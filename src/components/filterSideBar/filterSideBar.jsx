import React from 'react';

const FilterSidebar = ({ filters, setFilters, fields }) => {
  const handleChange = (field, value) => {
    // Convert value to number if it's a range
    setFilters(prev => ({ ...prev, [field]: Number(value) }));
  };

  return (
    <div className="filterSidebar">
      {fields.map((field, index) => (
        <div key={index} style={{ marginBottom: '15px' }}>
          <label>{field.label}:</label>
          
          {field.type === 'text' && (
            <input
              type="text"
              value={filters[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          )}
          
          {field.type === 'range' && (
            <div className="rangeInput">
              <div className="rangeValue" style={{ marginBottom: '5px' }}>
                <span>
                  {field.name === "minPrice" || field.name === "maxPrice"
                    ? `$${filters[field.name] || 0}`
                    : filters[field.name] || 0}
                </span>
              </div>
              <input
                type="range"
                min={field.min}
                max={field.max}
                step={field.name === "maxScore" ? 0.1 : 1} // <- step fix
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