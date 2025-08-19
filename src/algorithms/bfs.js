// src/algorithms/bfs.js
export function bfs(grid, start, end) {
  const rows = grid.length;
  const cols = grid[0].length;

  const inBounds = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));

  const q = [];
  q.push([start.r, start.c]);
  visited[start.r][start.c] = true;

  const visitedOrder = [];
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];

  while (q.length) {
    const [r, c] = q.shift();
    visitedOrder.push({ r, c });
    if (r === end.r && c === end.c) break;

    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      if (visited[nr][nc]) continue;
      if (grid[nr][nc].isWall) continue;

      visited[nr][nc] = true;
      prev[nr][nc] = [r, c];
      q.push([nr, nc]);
    }
  }

  // reconstruct shortest path
  const path = [];
  if (!visited[end.r][end.c]) return { visitedOrder, path };

  let cur = [end.r, end.c];
  while (cur) {
    const [r, c] = cur;
    path.push({ r, c });
    cur = prev[r][c];
  }
  path.reverse();

  return { visitedOrder, path };
}
