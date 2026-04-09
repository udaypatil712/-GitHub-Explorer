import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    console.log("Search input:", value);
    setInput(value);
    onSearch(value);
  };

  return (
    <div className="flex justify-center px-4 my-6">
      <div className="w-full max-w-md">
        <input
          type="text"
          placeholder="Search GitHub users..."
          value={input}
          onChange={handleChange}
          className="w-full px-4 py-2 text-base border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>
    </div>
  );
}
