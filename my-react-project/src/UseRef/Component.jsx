import { useEffect, useRef } from "react";

export default function Component() {
    const inputRef = useRef();

    useEffect(() => {
        console.log("Component Render");
    }, []);

    const handleClick = () => {
        inputRef.current.focus();
    };

    return (
        <div>
            <button
                onClick={handleClick}
                className="mx-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-200"
            >
                Click me
            </button>
            <input
                ref={inputRef}
                type="text"
                placeholder="Type something..."
                className="px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
        </div>
    );
}
