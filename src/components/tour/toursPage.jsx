import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GetDataQuery from "../../common/getDataQuery";
import FilterSidebar from "../filterSideBar/filterSideBar";
import SortingSidebar from "../sortSideBar/sortSideBar";
import "../../styles/hotelsPage.css";

const Tours = () => {
  const [tours, setTours] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    startCity: "",
    endCity: "",
    minPrice: 0,
    maxPrice: 100,
  });

  const [sortOption, setSortOption] = useState(null); // null initially

  const fields = [
    { label: "Company Name", name: "name", type: "text" },
    { label: "Min Price", name: "minPrice", type: "range", min: 0, max: 100 },
    { label: "Max Price", name: "maxPrice", type: "range", min: 0, max: 100 },
    { label: "Start City", name: "startCity", type: "text" },
    { label: "Ending City", name: "endCity", type: "text" },
  ];

  const sortFields = [
    { label: "Company Name", name: "companyName" },
    { label: "Price", name: "price" },
    { label: "Capacity", name: "capacity" },
  ];

  useEffect(() => {
    const fetchTour = async () => {
      try {
        const result = await GetDataQuery.fetchGetLinks("tours");
        setTours(result);
        console.log(JSON.stringify(result, null, 2));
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
    const matchesName = (tour.companyName || "")
      .toLowerCase()
      .includes(filters.name.toLowerCase());
    const matchesMinPrice = tour.price >= filters.minPrice;
    const matchesMaxPrice = tour.price <= filters.maxPrice;
    const matchesStartCity = (tour.origin || "")
      .toLowerCase()
      .includes(filters.startCity.toLowerCase());
    const matchesEndCity = (tour.destination || "")
      .toLowerCase()
      .includes(filters.endCity.toLowerCase());

    return matchesName && matchesMinPrice && matchesMaxPrice && matchesStartCity && matchesEndCity;
  });

  const sortedTours = sortOption
    ? [...filteredTours].sort((a, b) => {
        const { field, direction } = sortOption;
        const dir = direction === "asc" ? 1 : -1;

        const aValue = a[field];
        const bValue = b[field];

        if (typeof aValue === "string" && typeof bValue === "string") {
          return aValue.localeCompare(bValue) * dir;
        }
        if (typeof aValue === "number" && typeof bValue === "number") {
          return (aValue - bValue) * dir;
        }
        return 0;
      })
    : filteredTours;

  return (
    <div className="hotelsBody" style={{ display: "flex", gap: "20px" }}>
      {/* Sidebar Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", minWidth: "250px" }}>
        <SortingSidebar
          sortOption={sortOption}
          setSortOption={setSortOption}
          sortFields={sortFields}
        />
        <FilterSidebar filters={filters} setFilters={setFilters} fields={fields} />
      </div>

      {/* Tours List */}
      <div style={{ flex: 1 }}>
        <h1>Tours</h1>
        {sortedTours.length === 0 ? (
          <p>No tours found</p>
        ) : (
          <ul>
            {sortedTours.map((tour) => (
              <li key={tour._id}>
                <Link
                    to={`/tours/${tour._id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
              <img
                src={
                  tour.images && tour.images.length > 0
                    ? tour.images[0] // first image URL from backend
                    : "https://picsum.photos/600/400?random" // fallback if no image
                }
                alt={tour.companyName}
              />
                <h2>
                  {tour.origin} <span style={{ color: "#555" }}>To</span> {tour.destination}
                </h2>
                <p>Company: {tour.companyName}</p>
                <p>Capacity left: {tour.capacity}</p>
                <p>Price: ${tour.price}</p>
                <p
                  title={`Duration: ${calculateDuration(tour.timeToGo, tour.timeToBack)}`}
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "block",
                    maxWidth: "200px",
                  }}
                >
                  Duration: {calculateDuration(tour.timeToGo, tour.timeToBack)}
                </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Tours;