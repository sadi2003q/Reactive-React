import React, { useState } from "react";

const InputComponent = () => {
    const [name, setName] = useState("Sadi");
    const [quantity, setQuantity] = useState(0);
    const [payment, setPayment] = useState("");
    const [shipping, setShipping] = useState("");

    const handleNameChange = (e) => {
        setName(e.target.value);
    };

    const handlePaymentChange = (e) => {
        setPayment(e.target.value);
    };

    const handleShippingChange = (e) => {
        setShipping(e.target.value);
    };

    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1); 
    };

    const decreaseQuantity = () => {
        setQuantity((prev) => (prev > 0 ? prev - 1 : 0));
    };

    const resetQuantity = () => {
        setQuantity(0);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-full max-w-sm text-white">
                {/* Name Input */}
                <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="name">
                    Enter your name:
                </label>
                <input
                    id="name"
                    value={name}
                    onChange={handleNameChange}
                    className="w-full px-4 py-2 mb-4 rounded-md bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Type your name..."
                />

                {/* Quantity Display */}
                <p className="text-blue-400 text-lg font-semibold mb-4">
                    Quantity: <span className="text-white">{quantity}</span>
                </p>

                {/* Quantity Buttons */}
                <div className="flex items-center justify-between space-x-2 mb-6">
                    <button
                        onClick={decreaseQuantity}
                        className="w-1/3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition duration-200"
                    >
                        ↓
                    </button>
                    <button
                        onClick={resetQuantity}
                        className="w-1/3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition duration-200"
                    >
                        Reset
                    </button>
                    <button
                        onClick={increaseQuantity}
                        className="w-1/3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition duration-200"
                    >
                        ↑
                    </button>
                </div>

                {/* Payment Select */}
                <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="payment">
                    Select payment method:
                </label>
                <select
                    id="payment"
                    value={payment}
                    onChange={handlePaymentChange}
                    className="w-full px-4 py-2 mb-6 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                    <option value="" disabled>
                        -- Choose payment --
                    </option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="PayPal">PayPal</option>
                    <option value="Crypto">Crypto</option>
                </select>

                {/* Shipping Radio Buttons */}
                <fieldset className="mb-6">
                    <legend className="text-gray-300 text-sm font-medium mb-2">
                        Select shipping method:
                    </legend>
                    <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="shipping"
                                value="Standard"
                                checked={shipping === "Standard"}
                                onChange={handleShippingChange}
                                className="form-radio text-purple-500"
                            />
                            <span>Standard</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="shipping"
                                value="Express"
                                checked={shipping === "Express"}
                                onChange={handleShippingChange}
                                className="form-radio text-purple-500"
                            />
                            <span>Express</span>
                        </label>
                    </div>
                </fieldset>

                {/* Summary */}
                <div className="mt-6 space-y-2">
                    <p className="text-purple-400 text-lg font-semibold">
                        Name: <span className="text-white">{name || "..."}</span>
                    </p>
                    <p className="text-blue-400 text-lg font-semibold">
                        Quantity: <span className="text-white">{quantity}</span>
                    </p>
                    <p className="text-green-400 text-lg font-semibold">
                        Payment: <span className="text-white">{payment || "None"}</span>
                    </p>
                    <p className="text-yellow-400 text-lg font-semibold">
                        Shipping: <span className="text-white">{shipping || "None"}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default InputComponent;
