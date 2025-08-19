export function dijkstra(grid, start, end) {
  const rows = grid.length;
  const cols = grid[0].length;

  const inBounds = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;

  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));

  const visitedOrder = [];
  const dirs = [[1,0], [-1,0], [0,1], [0,-1]];

  // Min-heap priority queue (simple array for now)
  const pq = [];
  const push = (d, r, c) => {
    pq.push([d, r, c]);
    pq.sort((a, b) => a[0] - b[0]); // sort by distance
  };

  dist[start.r][start.c] = 0;
  push(0, start.r, start.c);

  while (pq.length) {
    const [d, r, c] = pq.shift();
    if (visited[r][c]) continue;
    visited[r][c] = true;
    visitedOrder.push({ r, c });

    if (r === end.r && c === end.c) break;

    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      if (grid[nr][nc].isWall) continue;

      const nd = d + 1; // cost = 1 per step
      if (nd < dist[nr][nc]) {
        dist[nr][nc] = nd;
        prev[nr][nc] = [r, c];
        push(nd, nr, nc);
      }
    }
  }

  // reconstruct path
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
