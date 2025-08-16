import React, { useState } from "react";

const MyFood = () => {
  const [food, setFood] = useState(["Apple", "Orange", "Banana"]);
  const [newFood, setNewFood] = useState("");

  const handleAddFood = () => {
    if (newFood.trim() !== "") {
      setFood(f => [...f, newFood.trim()]);
      setNewFood(""); // clear input after adding
    }
  };

  const handleRemoveFood = (index) => {
    setFood(food.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 mt-10">
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
        🍽️ List of Food
      </h2>

      <ul className="list-disc list-inside mb-4 text-gray-700">
        {food.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center py-1 border-b last:border-none"
          >
            <span>{item}</span>
            <button
              onClick={() => handleRemoveFood(index)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter Food Name"
          value={newFood}
          onChange={(e) => setNewFood(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          onClick={handleAddFood}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Add Food
        </button>
      </div>
    </div>
  );
};

export default MyFood;
