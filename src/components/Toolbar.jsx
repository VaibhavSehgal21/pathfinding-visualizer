import React, { useState } from "react";

export default function Toolbar({
  mode,
  setMode,
  onClearWalls,
  onReset,
  onRunBfs,
  onRunDfs,
  onRunDijkstra,
  onRunAstar,
  isAnimating,
}) {
  const [selectedAlgo, setSelectedAlgo] = useState("bfs"); // default algo

  const base =
    "px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200";
  const disabled = isAnimating ? "opacity-50 cursor-not-allowed" : "";

  const ModeBtn = (m, label) => (
    <button
      onClick={() => setMode(m)}
      disabled={isAnimating}
      className={`${base} ${
        mode === m
          ? "bg-blue-600 text-white border-blue-600 shadow-lg"
          : "bg-gray-100 text-gray-800 hover:bg-gray-200 border-gray-300"
      } ${disabled}`}
    >
      {label}
    </button>
  );

  const handleRun = () => {
    if (isAnimating) return;
    switch (selectedAlgo) {
      case "bfs":
        onRunBfs();
        break;
      case "dfs":
        onRunDfs();
        break;
      case "dijkstra":
        onRunDijkstra();
        break;

      default:
        break;
    }
  };

  return (
    <div
      className="flex items-center gap-3 mb-6 flex-wrap 
      bg-white/10 backdrop-blur-md shadow-xl px-6 py-4 rounded-2xl border border-gray-500/30"
    >
      {/* Mode buttons */}
      <span className="font-medium mr-1">Mode:</span>
      {ModeBtn("wall", "Walls")}
      {ModeBtn("start", "Start")}
      {ModeBtn("end", "End")}

      <div className="w-px h-6 bg-gray-300 mx-2" />

      {/* Clear / Reset */}
      <button
        onClick={onClearWalls}
        disabled={isAnimating}
        className={`${base} bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300 ${disabled}`}
      >
        Clear Walls
      </button>
      <button
        onClick={onReset}
        disabled={isAnimating}
        className={`${base} bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300 ${disabled}`}
      >
        Reset Grid
      </button>

      <div className="w-px h-6 bg-gray-500/50 mx-2" />

      {/* Algorithm dropdown + Run */}
      <label className="font-semibold">Algorithm:</label>
      <select
        value={selectedAlgo}
        onChange={(e) => setSelectedAlgo(e.target.value)}
        disabled={isAnimating}
        className="border border-gray-300 rounded-xl px-3 py-2 text-sm 
          bg-gray-100 text-gray-900 hover:bg-gray-200 focus:outline-none 
          focus:ring-2 focus:ring-blue-400"
      >
        <option value="bfs">Breadth First Search</option>
        <option value="dfs">Depth First Search</option>
        <option value="dijkstra">Dijkstra</option>
      </select>

      <button
        onClick={handleRun}
        disabled={isAnimating}
        className={`${base} bg-blue-600 text-white hover:bg-blue-700 border-blue-600 shadow-lg ${disabled}`}
      >
        ▶ Run
      </button>
    </div>
  );
}

// import React from "react";

// export default function Toolbar({
//   mode,
//   setMode,
//   onClearWalls,
//   onReset,
//   onRunBfs,
//   onRunDfs,
//   onRunDijkstra,
//   onRunAstar,
//   isAnimating,
//   selectedAlgo,
//   setSelectedAlgo,
//   handleRun,
// }) {
//   const base =
//     "px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200";
//   const disabled = isAnimating ? "opacity-50 cursor-not-allowed" : "";

//   const ModeBtn = (m, label) => (
//     <button
//       onClick={() => setMode(m)}
//       disabled={isAnimating}
//       className={`${base} ${
//         mode === m
//           ? "bg-blue-600 text-white border-blue-600 shadow-lg"
//           : "bg-gray-100 text-gray-800 hover:bg-gray-200 border-gray-300"
//       } ${disabled}`}
//     >
//       {label}
//     </button>
//   );

//   return (
//     <div
//       className="flex items-center gap-3 mb-6 flex-wrap
//       bg-white/10 backdrop-blur-md shadow-xl px-6 py-4 rounded-2xl border border-gray-500/30"
//     >
//       {/* Mode buttons */}
//       <span className="font-semibold mr-2">Mode:</span>
//       {ModeBtn("wall", "Walls")}
//       {ModeBtn("start", "Start")}
//       {ModeBtn("end", "End")}

//       <div className="w-px h-6 bg-gray-500/50 mx-2" />

//       {/* Clear / Reset */}
//       <button
//         onClick={onClearWalls}
//         disabled={isAnimating}
//         className={`${base} bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300 ${disabled}`}
//       >
//         Clear Walls
//       </button>
//       <button
//         onClick={onReset}
//         disabled={isAnimating}
//         className={`${base} bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300 ${disabled}`}
//       >
//         Reset Grid
//       </button>

//       <div className="w-px h-6 bg-gray-500/50 mx-2" />

//       {/* Algorithm dropdown + Run */}
//       <label className="font-semibold">Algorithm:</label>
//       <select
//         value={selectedAlgo}
//         onChange={(e) => setSelectedAlgo(e.target.value)}
//         disabled={isAnimating}
//         className="border border-gray-300 rounded-xl px-3 py-2 text-sm
//           bg-gray-100 text-gray-900 hover:bg-gray-200 focus:outline-none
//           focus:ring-2 focus:ring-blue-400"
//       >
//         <option value="bfs">Breadth First Search</option>
//         <option value="dfs">Depth First Search</option>
//         <option value="dijkstra">Dijkstra</option>
//         <option value="astar">A*</option>
//       </select>

//       <button
//         onClick={handleRun}
//         disabled={isAnimating}
//         className={`${base} bg-blue-600 text-white hover:bg-blue-700 border-blue-600 shadow-lg ${disabled}`}
//       >
//         ▶ Run
//       </button>
//     </div>
//   );
// }
