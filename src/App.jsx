import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Simple Counter App</h1>
      <div className="bg-white shadow-xl rounded-2xl p-6 w-64 text-center">
        <p className="text-xl mb-4">Count: {count}</p>
        <div className="flex flex-col gap-3">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600"
          onClick={() => setCount(count + 1)}
        >
          Increase
        </button>
        <button
          className="px-4 py-2 bg-red-500 text-white rounded-xl shadow hover:bg-red-600"
          onClick={() => setCount(count - 1)}
        >
          Decrease
        </button>
        <button
          className="px-4 py-2 bg-gray-600 text-white rounded-xl shadow hover:bg-gray-700"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
      </div>
    </div>
  );
}
