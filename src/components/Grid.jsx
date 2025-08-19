import React, { useEffect, useMemo, useState } from "react";
import Node from "./Node";
import Toolbar from "./Toolbar";
import { bfs } from "../algorithms/bfs";
import { dfs } from "../algorithms/dfs";
import { dijkstra } from "../algorithms/dijkstra";

// Pick dimensions per breakpoint
function dimsForWidth(w) {
  if (w < 640) return { rows: 14, cols: 18 }; // phones
  if (w < 1024) return { rows: 18, cols: 32 }; // tablets / small laptops
  return { rows: 20, cols: 40 }; // desktops
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function makeGrid(rows, cols, start, end) {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      row: r,
      col: c,
      isStart: r === start.row && c === start.col,
      isEnd: r === end.row && c === end.col,
      isWall: false,
      isVisited: false,
      isPath: false,
    }))
  );
}

export default function Grid() {
  // dynamic dimensions + cell size
  const [rows, setRows] = useState(20);
  const [cols, setCols] = useState(40);
  const [cellSize, setCellSize] = useState(24);

  // grid & UI state
  const [grid, setGrid] = useState(() =>
    makeGrid(20, 40, { row: 10, col: 2 }, { row: 10, col: 37 })
  );
  const [mode, setMode] = useState("wall"); // "wall" | "start" | "end"
  const [mouseDown, setMouseDown] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Recompute dimensions + cell size on load/resize (this resets the grid)
  useEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      const { rows: R, cols: C } = dimsForWidth(w);

      // put start/end near the middle horizontally
      const start = { row: Math.floor(R / 2), col: 2 };
      const end = { row: Math.floor(R / 2), col: C - 3 };

      // estimate container width (cap to 1100px and subtract some padding)
      const containerWidth = Math.min(w - 32, 1100);
      // compute a square cell size that fits all columns, clamp to a nice range
      const size = clamp(Math.floor(containerWidth / C) - 2, 14, 28);

      setRows(R);
      setCols(C);
      setCellSize(size);
      setGrid(makeGrid(R, C, start, end));
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // find current start/end (for moving them)
  const startPos = useMemo(() => {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) if (grid[r][c].isStart) return { r, c };
    return null;
  }, [grid, rows, cols]);

  const endPos = useMemo(() => {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) if (grid[r][c].isEnd) return { r, c };
    return null;
  }, [grid, rows, cols]);

  const setCell = (r, c, patch) =>
    setGrid((g) =>
      g.map((row, ri) =>
        row.map((cell, ci) =>
          ri === r && ci === c ? { ...cell, ...patch } : cell
        )
      )
    );

  const handlePaint = (r, c, isDrag = false) => {
    if (isAnimating) return; // lock during animation
    const cell = grid[r][c];
    if (mode === "wall") {
      if (cell.isStart || cell.isEnd) return;
      setCell(r, c, {
        isWall: isDrag ? true : !cell.isWall,
        isVisited: false,
        isPath: false,
      });
    } else if (mode === "start") {
      if (cell.isEnd) return;
      if (startPos) setCell(startPos.r, startPos.c, { isStart: false });
      setCell(r, c, {
        isStart: true,
        isWall: false,
        isVisited: false,
        isPath: false,
      });
    } else if (mode === "end") {
      if (cell.isStart) return;
      if (endPos) setCell(endPos.r, endPos.c, { isEnd: false });
      setCell(r, c, {
        isEnd: true,
        isWall: false,
        isVisited: false,
        isPath: false,
      });
    }
  };

  const clearWalls = () =>
    setGrid((g) =>
      g.map((row) => row.map((cell) => ({ ...cell, isWall: false })))
    );

  const clearSearch = () =>
    setGrid((g) =>
      g.map((row) =>
        row.map((cell) => ({ ...cell, isVisited: false, isPath: false }))
      )
    );

  const resetGrid = () => {
    const start = { row: Math.floor(rows / 2), col: 2 };
    const end = { row: Math.floor(rows / 2), col: cols - 3 };
    setGrid(makeGrid(rows, cols, start, end));
  };

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const runAlgorithm = async (algo) => {
    if (isAnimating || !startPos || !endPos) return;
    setIsAnimating(true);
    clearSearch();

    const { visitedOrder, path } = algo(grid, startPos, endPos);
    await animateSearch(visitedOrder, path);

    setIsAnimating(false);
  };

  const runBfs = () => runAlgorithm(bfs);
  const runDfs = () => runAlgorithm(dfs);
  const runDijkstra = () => runAlgorithm(dijkstra);
  // const runAstar = () => runAlgorithm(astar);

  const animateSearch = async (visitedOrder, path) => {
    // animate visited
    for (const { r, c } of visitedOrder) {
      if (grid[r][c].isStart || grid[r][c].isEnd) continue;
      setCell(r, c, { isVisited: true });
      await sleep(10);
    }
    // animate shortest path
    for (const { r, c } of path) {
      if (grid[r][c].isStart || grid[r][c].isEnd) continue;
      setCell(r, c, { isPath: true });
      await sleep(20);
    }
  };

  // container width fitted to content, capped to 1100px
  const containerPx = Math.min(1100, cellSize * cols + 2);

  return (
    <div
      className="flex flex-col items-center p-6 select-none "
      onMouseLeave={() => setMouseDown(false)}
    >
      <Toolbar
        mode={mode}
        setMode={setMode}
        onClearWalls={clearWalls}
        onReset={resetGrid}
        onRunBfs={runBfs}
        onRunDfs={runDfs}
        onRunDijkstra={runDijkstra}
        // onRunAstar={runAstar}
        isAnimating={isAnimating}
      />

      <div
        className="grid gap-[1px]  p-[1px] rounded-md bg-slate-300"
        style={{
          gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
          // width: containerPx,
          width: "fit-content",

          maxWidth: "95vw",
        }}
        onMouseUp={() => setMouseDown(false)}
      >
        {grid.map((row, r) =>
          row.map((node, c) => (
            <Node
              key={`${r}-${c}`}
              node={node}
              size={cellSize}
              onMouseDown={() => {
                setMouseDown(true);
                handlePaint(r, c, false);
              }}
              onMouseEnter={() => {
                if (mouseDown) handlePaint(r, c, true);
              }}
              onMouseUp={() => setMouseDown(false)}
            />
          ))
        )}
      </div>
    </div>
  );
}
