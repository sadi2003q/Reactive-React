import React, { useState, useEffect } from "react";

export default function MyCounter() {
  const [count, setCount] = useState(0);

  const [color, setColor] = useState("green");

  const addCount = () => {
    setCount((c) => c + 1);
  };


  const subtractCount = () => {
    setCount((c) => c - 1);
  };

  const handleColor = () => {
    setColor((c) => c=="green" ? "red" : "green")
  }


  useEffect(() => {
    document.title = `count Value : ${count}`;
  }, [count]);

  return (
    <div className="flex items-center justify-center p-10 bg-gray-100">
      <div className="w-64 p-6 bg-white rounded-xl shadow-md border border-gray-200">
        <h1 style={{ color: color }} className="text-xl font-semibold text-gray-800 text-center mb-4">
          Counter
        </h1>
        <p className="text-3xl font-bold text-center mb-6 text-indigo-600">
          {count}
        </p>
        <button
          onClick={addCount}
          className="w-full py-2 mt-2 text-sm font-medium text-white bg-indigo-500 rounded-lg hover:bg-indigo-600 transition"
        >
          + Add Count
        </button>

        <button
          onClick={subtractCount}
          className="w-full py-2 mt-2 text-sm font-medium text-white bg-indigo-500 rounded-lg hover:bg-indigo-600 transition"
        >
          - Subtract Count
        </button>

        <button
          onClick={handleColor}
          className="w-full py-2 mt-2 text-sm font-medium text-white bg-indigo-500 rounded-lg hover:bg-indigo-600 transition"
        >
          Change Color
        </button>

      </div>
    </div>
  );
}
