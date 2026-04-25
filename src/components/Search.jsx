import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi"; // react-icons kutubxonasidan

function Search() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim() === "") return;
    localStorage.setItem("searchQuery", query); 
    alert("Qidiruv so‘rovi saqlandi: " + query);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md p-6 rounded-2xl shadow-xl border bg-gray-50 relative">
        {/* Search Icon */}
        <FiSearch className="absolute top-6 left-6 text-white bg-white text-2xl" />

        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🔍 Search
        </h1>

        <input
          type="text"
          placeholder="Type to search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border rounded-lg px-10 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex justify-between">
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
          <button
            onClick={() => navigate(-1)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default Search;

