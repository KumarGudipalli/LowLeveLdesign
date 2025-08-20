import React from "react";
type CoutProps = {
    count :number
}
function Shimmer({count}:CoutProps) {
  return (
    <div className="flex flex-wrap">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className="p-5 m-6 border border-b rounded-lg animate-pulse"
          >
            <div className="w-64 h-64 bg-gray-200"></div>
          </div>
        ))}
    </div>
  );
}

export default Shimmer;
