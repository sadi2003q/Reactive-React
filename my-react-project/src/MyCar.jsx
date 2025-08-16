import React, { useState } from "react";

const MyCar = () => {
  const [car, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  const handleYearChange = (e) => {
    setCar(c => ({ ...car, year: e.target.value }));
  };

  const handleMakeChange = (e) => {
    setCar(c => ({ ...car, make: e.target.value }));
  };

  const handleModelChange = (e) => {
    setCar(c => ({ ...car, model: e.target.value }));
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 mt-10">
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
        🚗 Your Favorite Car
      </h2>

      <p className="text-lg text-gray-700 text-center mb-6">
        {car.year}, {car.make}, {car.model}
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Year
          </label>
          <input
            type="number"
            value={car.year}
            onChange={handleYearChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Model
          </label>
          <input
            type="text"
            value={car.model}
            onChange={handleModelChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Make
          </label>
          <input
            type="text"
            value={car.make}
            onChange={handleMakeChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>
    </div>
  );
};

export default MyCar;
