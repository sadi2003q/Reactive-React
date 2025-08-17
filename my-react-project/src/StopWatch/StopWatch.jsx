import { useEffect, useRef, useState } from "react";

export default function StopWatch() {

    const [isRunning, setIsRunning] = useState(false)
    const [elaspedTime, setElaspedTime] = useState()
    const intervalID = useRef(null)
    const startTimeRef = useRef(0)


    useEffect(() => {

        if(isRunning) {
            intervalID.current = setInterval(() => {
                setElaspedTime(Date.now()-startTimeRef.current)
            }, 1);

            return (()=> {
                clearInterval(intervalID.current)
            })
        }


    }, [isRunning])


    const start = () => {
        setIsRunning(true)
        startTimeRef.current = Date.now()-elaspedTime
    }

    const stop = () => {
        setIsRunning(false)
    }

    const reset = () => {
        setElaspedTime(0)
        setIsRunning(false)
    }

    const formatTime = () => {
        
        let hours = Math.floor(elaspedTime / (1000*60*60))
        let minutes = Math.floor(elaspedTime / (1000*60) % 60)
        let seconds = Math.floor(elaspedTime / (1000) % 60)
        let miliSeconds = Math.floor(elaspedTime % 1000 / 10)


        return `${hours} : ${minutes} : ${seconds} : ${miliSeconds}`
    }

    



    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-2xl p-8 w-80 text-center">
            {/* Time Display */}
            <div className="text-3xl font-mono font-bold text-gray-800 mb-6">
                {formatTime()}
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4">
                <button
                onClick={start}
                className="px-4 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition"
                >
                Start
                </button>
                <button
                onClick={stop}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow-md hover:bg-yellow-600 transition"
                >
                Stop
                </button>
                <button
                onClick={reset}
                className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition"
                >
                Reset
                </button>
            </div>
            </div>
        </div>
    );


}