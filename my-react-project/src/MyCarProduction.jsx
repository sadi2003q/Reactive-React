import React, { useState } from "react";

export default function MyCarProduction() {
  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");

  const handleAddCar = () => {
    if (carMake.trim() !== "" && carModel.trim() !== "") {
      setCars( c => [...c, { year: carYear, make: carMake, model: carModel }]);
      // reset input fields
      setCarYear(new Date().getFullYear());
      setCarMake("");
      setCarModel("");
    }
  };

  const handleRemoveCar = (index) => {
    setCars(c => (c.filter((_, i) => i !== index)));
  };

  const handleYearChange = (e) => {
    setCarYear(e.target.value);
  };

  const handleMakeChange = (e) => {
    setCarMake(e.target.value);
  };

  const handleModelChange = (e) => {
    setCarModel(e.target.value);
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg rounded-2xl p-6 mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        🚘 Car Production List
      </h2>

      {/* Form */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Year
          </label>
          <input
            type="number"
            value={carYear}
            onChange={handleYearChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Make
          </label>
          <input
            type="text"
            value={carMake}
            onChange={handleMakeChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Model
          </label>
          <input
            type="text"
            value={carModel}
            onChange={handleModelChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <button
          onClick={handleAddCar}
          className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
        >
          Add Car
        </button>
      </div>

      {/* Car List */}
      <ul className="space-y-2">
        {cars.map((car, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg"
          >
            <span>
              {car.year} - {car.make} {car.model}
            </span>
            <button
              onClick={() => handleRemoveCar(index)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
