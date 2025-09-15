import React from 'react';

const FilterSidebar = ({ filters, setFilters, fields }) => {
  const handleChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="filterSidebar">
      {fields.map((field, index) => (
        <div key={index}>
          <label>{field.label}:</label>
          {field.type === 'text' && (
            <input
              type="text"
              value={filters[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          )}
          {field.type === 'range' && (
            <div className="priceRange">
              <div className="price-values">
                <span>${filters[field.name] || 0}</span>
              </div>
              <input
                type="range"
                min={field.min}
                max={field.max}
                value={filters[field.name] || 0}
                onChange={(e) => handleChange(field.name, e.target.value)}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FilterSidebar;