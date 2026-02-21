'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [count, setCount] = useState(0);
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('tasks');
    if (!stored) return;
    try {
      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
        setTasks(parsed);
      }
    } catch {
      // Ignore malformed storage.
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const next = taskInput.trim();
    if (!next) return;
    setTasks((prev) => [...prev, next]);
    setTaskInput('');
  };

  const deleteTask = (index: number) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 gap-8">
      <h1 className="text-4xl font-bold mb-6">Nick’s First Web App 🚀</h1>

      <div className="flex flex-col items-center gap-4">
        <p className="text-xl">Count: {count}</p>

        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Increase
        </button>
      </div>

      <div className="w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-3">Tasks</h2>

        <div className="flex gap-2 mb-4">
          <input
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') addTask();
            }}
            placeholder="Add a task"
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>

        {tasks.length === 0 ? (
          <p className="text-sm text-gray-500">No tasks yet.</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task, index) => (
              <li
                key={`${task}-${index}`}
                className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-2"
              >
                <span>{task}</span>
                <button
                  onClick={() => deleteTask(index)}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
