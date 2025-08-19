// src/algorithms/dfs.js
export function dfs(grid, start, end) {
  const rows = grid.length;
  const cols = grid[0].length;

  const inBounds = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));

  const visitedOrder = [];
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  let found = false;

  function dfsHelper(r, c) {
    if (found) return; // stop exploring once end is found
    visitedOrder.push({ r, c });
    visited[r][c] = true;

    if (r === end.r && c === end.c) {
      found = true;
      return;
    }

    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      if (visited[nr][nc]) continue;
      if (grid[nr][nc].isWall) continue;

      prev[nr][nc] = [r, c];
      dfsHelper(nr, nc);
    }
  }

  // start DFS
  dfsHelper(start.r, start.c);

  // reconstruct path
  const path = [];
  if (!found) return { visitedOrder, path };

  let cur = [end.r, end.c];
  while (cur) {
    const [r, c] = cur;
    path.push({ r, c });
    cur = prev[r][c];
  }
  path.reverse();

  return { visitedOrder, path };
}
