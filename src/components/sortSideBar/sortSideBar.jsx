import React from "react";
import "../../styles/sortSideBar.css";

const SortingSidebar = ({ sortOption, setSortOption, sortFields }) => {
  const handleSelect = (field) => {
    if (!sortOption || sortOption.field !== field) {
      // default ascending
      setSortOption({ field, direction: "asc" });
    } else {
      // toggle direction
      const newDirection = sortOption.direction === "asc" ? "desc" : "asc";
      setSortOption({ field, direction: newDirection });
    }
  };

  return (
    <div className="sortingSidebar">
      <h3 className="sorting-title">Sort By</h3>
      <ul className="sorting-list">
        {sortFields.map((sf) => {
          const isActive = sortOption && sortOption.field === sf.name;
          return (
            <li
              key={sf.name}
              className={`sorting-item ${isActive ? "active" : ""}`}
              onClick={() => handleSelect(sf.name)}
            >
              {sf.label}
              {isActive && (
                <span className="direction-arrow">
                  {sortOption.direction === "asc" ? "↑" : "↓"}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SortingSidebar;