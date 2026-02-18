import React, { useState } from "react";
import "./searchbar.css";
import { FaSearch } from "react-icons/fa";

function SearchBar() {
  const [unit, setUnit] = useState("C");

  const toggleUnit = () => {
    setUnit(unit === "C" ? "F" : "C");
  };

  return (
    <div className="search-wrapper">
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <div className="divider"></div>
        <input
          type="text"
          placeholder="Search city..."
          className="search-input"
        />
      </div>

      <button className="unit-toggle" onClick={toggleUnit}>
        {unit === "C" ? "Show °F" : "Show °C"}
      </button>
    </div>
  );
}

export default SearchBar;