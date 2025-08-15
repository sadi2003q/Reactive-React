import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="p-4 text-center">
      <h1 className="text-white text-3xl mb-4">Counter: {count}</h1>

      <div>
        <button
          onClick={increment}
          className="bg-green-400 hover:bg-green-500 text-black font-semibold px-4 py-2 m-2 rounded"
        >
          Increment
        </button>

        <button
          onClick={decrement}
          className="bg-red-400 hover:bg-red-500 text-black font-semibold px-4 py-2 m-2 rounded"
        >
          Decrement
        </button>

        <button
          onClick={reset}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 m-2 rounded"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
