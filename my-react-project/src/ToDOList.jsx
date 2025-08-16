import React, {useState} from "react";

export default function ToDoList() {

    const [task, setTask] = useState([]);
    const [newTask, setNewTask] = useState("")

    const handleInputChange = (e) => {
        setNewTask(e.target.value);
    };

    const addTaks = () => {
        if (newTask.trim() === "") return; 
        setTask(t => t ? [...t, newTask] : [newTask]);
        setNewTask(""); 
    }

    const deleteTask = (index) => {
        setTask(t => t.filter((_, i) => i !== index));
    }

    const handleMoveTaksUp = (index) => {
        if (index === 0) return; // Can't move first item up
        setTask(t => {
            const newTasks = [...t];
            [newTasks[index - 1], newTasks[index]] = [newTasks[index], newTasks[index - 1]];
            return newTasks;
        });
    }

    const handleMoveTaksDown = (index) => {
        if (!task || index === task.length - 1) return; // Can't move last item down
        setTask(t => {
            const newTasks = [...t];
            [newTasks[index], newTasks[index + 1]] = [newTasks[index + 1], newTasks[index]];
            return newTasks;
        });
    }
    return (
        <div className="max-w-2xl mx-auto mt-10 mb-10 p-6 bg-white shadow-lg rounded-xl">
            <h1 className="text-3xl font-bold text-center text-emerald-600 mb-6">
            My To-Do List
            </h1>

            {/* Input Section */}
            <div className="flex gap-3 mb-6">
            <input
                type="text"
                value={newTask}
                onChange={handleInputChange}
                placeholder="Add a new task..."
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <button
                onClick={addTaks}
                className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-500 transition"
            >
                Add
            </button>
            </div>

            {/* Task List */}
            <ul className="space-y-3">
            {task && task.map((item, index) => (
                <li
                key={index}
                className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-100 transition"
                >
                <span className="flex-1">{item}</span>
                <div className="flex gap-2">
                    <button
                    onClick={() => handleMoveTaksUp(index)}
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-400 transition"
                    >
                    ↑
                    </button>
                    <button
                    onClick={() => handleMoveTaksDown(index)}
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-400 transition"
                    >
                    ↓
                    </button>
                    <button
                    onClick={() => deleteTask(index)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-400 transition"
                    >
                    🗑
                    </button>
                </div>
                </li>
            ))}
            </ul>
        </div>
    );
}
