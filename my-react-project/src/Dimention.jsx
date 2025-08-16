import React, { useEffect, useState } from "react";

export default function Dimension() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  const handleDimension = () => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener("resize", handleDimension);
    return () => {
      window.removeEventListener("resize", handleDimension);
    };
  }, []);

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white shadow-2xl rounded-2xl p-8 text-center max-w-sm w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          📐 Window Dimensions
        </h1>
        <div className="space-y-2">
          <p className="text-lg font-semibold text-gray-700">
            Width: <span className="text-indigo-600">{width}px</span>
          </p>
          <p className="text-lg font-semibold text-gray-700">
            Height: <span className="text-pink-600">{height}px</span>
          </p>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Resize the window to see it update 🔄
        </p>
      </div>
    </div>
  );
}
