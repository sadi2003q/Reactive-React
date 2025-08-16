import React, { useEffect, useState } from "react";

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalID = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalID);
    };
  }, []);

  const formatTime = () => {
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();
    const meridiem = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    // add leading zero
    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    return (
      <span className="text-6xl font-mono tracking-widest text-green-400 bg-black px-6 py-4 rounded-xl shadow-lg">
        {formattedHours}
        <span className="text-red-500"> : </span>
        {formattedMinutes}
        <span className="text-red-500"> : </span>
        {formattedSeconds}{" "}
        <span className="text-yellow-400 font-bold ml-2">{meridiem}</span>
      </span>
    );
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      {formatTime()}
    </div>
  );
}
