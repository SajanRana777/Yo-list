import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add task
  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
      setTask("");
    }
  };

  // Toggle complete
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    
    <div className="h-screen bg-gray-100 flex flex-col items-center justify-center  p-6 ">
      <h1 className="text-3xl font-bold text-blue-600 mb-6  "> To-Do List</h1>

      {/* Input */}
      <div className="flex w-full max-w-md mb-6 ">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task..."
          className="flex-grow p-2 border rounded-l-lg outline-none"
        />
        <button
          onClick={addTask}
          className="px-4 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <ul className="w-full max-w-md space-y-2">
        {tasks.map((t) => (
          <li
            key={t.id}
            className="flex justify-between items-center p-3 bg-white rounded-lg shadow"
          >
            <span
              onClick={() => toggleTask(t.id)}
              className={`cursor-pointer ${
                t.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {t.text}
            </span>
            <button
              onClick={() => deleteTask(t.id)}
              className="text-red-500 hover:text-red-700"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
    
  );
}

export default App;
