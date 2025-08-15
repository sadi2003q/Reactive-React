import React, { useState } from "react";

const ColorPicker = () => {
    const [color, setColor] = useState("#FFFFFF");
    const [copied, setCopied] = useState(false);

    const handleColorChange = (e) => {
        setColor(e.target.value);
        setCopied(false);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(color);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-full max-w-sm text-center text-white">
                <h2 className="text-xl font-bold mb-4 text-purple-400">🎨 Color Picker</h2>

                {/* Color Picker Input */}
                <input
                    type="color"
                    value={color}
                    onChange={handleColorChange}
                    className="w-24 h-24 border-none mb-4cursor-pointer"
                    title="Pick a color"
                />

                {/* Color Preview Box */}
                <div
                    className="w-full h-20 rounded-lg mb-4 border border-gray-700"
                    style={{ backgroundColor: color }}
                />

                {/* Color Code Display */}
                <div className="flex items-center justify-between bg-gray-800 px-4 py-2 rounded-lg">
                    <span className="text-lg font-mono">{color.toUpperCase()}</span>
                    <button
                        onClick={copyToClipboard}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-sm transition"
                    >
                        {copied ? "Copied!" : "Copy"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ColorPicker;
