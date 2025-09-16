import React, { useEffect, useState } from 'react';
import GetDataQuery from '../../common/getDataQuery';
import FilterSidebar from '../filterSideBar/filterSideBar';
import '../../styles/hotelsPage.css';

const Tours = () => {
  const [tours, setTours] = useState([]);
  const [filters, setFilters] = useState({
    name: '',
    startCity: '',
    endCity: '',
    minPrice: 0,
    maxPrice: 100
  });

  const fields = [
    { label: 'Company Name', name: 'name', type: 'text' },
    { label: 'Min Price', name: 'minPrice', type: 'range', min: 0, max: 100 },
    { label: 'Max Price', name: 'maxPrice', type: 'range', min: 0, max: 100 },
    { label: 'Start City', name: 'startCity', type: 'text' },
    { label: 'Ending City', name: 'endCity', type: 'text' }
  ];

  useEffect(() => {
    const fetchTour = async () => {
      try {
        const result = await GetDataQuery.fetchGetLinks('tours');
        setTours(result);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTour();
  }, []);

    const calculateDuration = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffMs = endDate - startDate;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (diffDays > 0 && diffHours > 0) return `${diffDays} day(s) and ${diffHours} hour(s)`;
    if (diffDays > 0) return `${diffDays} day(s)`;
    return `${diffHours} hour(s)`;
  };

  const filteredTours = tours.filter((tour) => {
    const matchesName = tour.companyName.toLowerCase().includes(filters.name.toLowerCase());
    const matchesMinPrice = tour.price >= filters.minPrice;
    const matchesMaxPrice = tour.price <= filters.maxPrice;
    const matchesStartCity = tour.origin.toLowerCase().includes(filters.startCity.toLowerCase());
    const matchesEndCity = tour.origin.toLowerCase().includes(filters.endCity.toLowerCase());
    return matchesName && matchesMinPrice && matchesMaxPrice && matchesStartCity && matchesEndCity;
  });

  return (
    <div className="hotelsBody" style={{ display: 'flex', gap: '20px' }}>
      <FilterSidebar filters={filters} setFilters={setFilters} fields={fields} />
      <div style={{ flex: 1 }}>
        <h1>Tours</h1>
        {filteredTours.length === 0 ? (
          <p>No tours found</p>
        ) : (
          <ul>
            {filteredTours.map((tour) => (
              <li key={tour._id}>
                <img
                  src={tour.image || 'https://picsum.photos/600/400?random'}
                  alt={tour.companyName}
                />
                <h2>
                  {tour.origin}{" "}
                  <span style={{ color: "#555" }}>To</span>{" "}
                  {tour.destination}
                </h2>
                <p>Company: {tour.companyName}</p>
                <p>Capacity left: {tour.capacity}</p>
                <p>Price: {tour.price}</p>
                <p
                  title={`Duration: ${calculateDuration(tour.timeToGo, tour.timeToBack)}`}
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "block",
                    maxWidth: "200px", // adjust this width as you like
                  }}
                >
                  Duration: {calculateDuration(tour.timeToGo, tour.timeToBack)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Tours;