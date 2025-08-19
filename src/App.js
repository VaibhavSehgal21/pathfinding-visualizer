// import './App.css';
// import Grid from "./components/Grid";

// function App() {
//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
//       <h1 className="text-2xl font-bold mb-4">Pathfinding Visualizer</h1>
//       <Grid />
//     </div>
//   );
// }

// export default App;

import './App.css';
import Grid from "./components/Grid";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white p-6">
      <h1 className="text-3xl font-extrabold mb-6 tracking-wide drop-shadow-lg">
        Pathfinding Visualizer
      </h1>
      <Grid />
    </div>
  );
}

export default App;
