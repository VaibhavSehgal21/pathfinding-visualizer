import React from "react";

export default function Node({
  node,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  size,
}) {
  const { isStart, isEnd, isWall, isVisited, isPath } = node;

  // Variable to hold the CSS class for the background color
  let backgroundClass = "bg-white";
  // Variable to hold the content to display inside the node (the emoji)
  let content = null;

  // The order of these checks is important to make sure the
  // monkey and banana appear on top of visited/path nodes.
  if (isStart) {
    // content = (
    //   <img src="/dog.jpeg" alt="dog" className="w-4 h-4 object-contain" />
    // );
    content = "🐶";
    backgroundClass = "bg-emerald-500";
  } else if (isEnd) {
    content = "🦴";
    // We don't want a background color if there's a banana
    backgroundClass = "bg-red-500";
  } else if (isPath) {
    backgroundClass = "bg-amber-400"; // Your path color
  } else if (isVisited) {
    backgroundClass = "bg-sky-300"; // Your visited color
  } else if (isWall) {
    content = "🧱";
    backgroundClass = "bg-slate-300";
  }

  return (
    <div
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onMouseUp={onMouseUp}
      style={{ width: size, height: size }}
      // We combine all the necessary classes here.
      // The `backgroundClass` variable provides the correct background color.
      className={`border border-slate-300 flex items-center justify-center text-lg ${backgroundClass} transition-colors duration-100`}
    >
      {/* The `content` variable places the emoji inside the div */}
      {content}
    </div>
  );
}
