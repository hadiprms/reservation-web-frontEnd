import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GetDataQuery from "../../common/getDataQuery";
import "../../styles/hotelsPage.css";
import FilterSidebar from "../filterSideBar/filterSideBar";
import SortingSidebar from "../sortSideBar/sortSideBar";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    minPrice: 0,
    maxPrice: 100,
    city: "",
    maxScore: 5,
  });

  // Sorting state: null initially (no sorting)
  const [sortOption, setSortOption] = useState(null);

  const fields = [
    { label: "Hotel Name", name: "name", type: "text" },
    { label: "Min Price", name: "minPrice", type: "range", min: 0, max: 100 },
    { label: "Max Price", name: "maxPrice", type: "range", min: 0, max: 100 },
    { label: "City", name: "city", type: "text" },
    { label: "Max Score", name: "maxScore", type: "range", min: 0, max: 5 }
  ];

  const sortFields = [
    { label: "Name", name: "hotelName" },
    { label: "Price", name: "price" },
    { label: "Score", name: "pointOfUsers" },
  ];

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const result = await GetDataQuery.fetchGetLinks("hotels");
        setHotels(result);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHotel();
  }, []);

  const filteredHotels = hotels.filter(hotel => {
    const matchesName = (hotel.hotelName || "")
      .toLowerCase()
      .includes(filters.name.toLowerCase());
    const matchesMinPrice = hotel.price >= filters.minPrice;
    const matchesMaxPrice = hotel.price <= filters.maxPrice;
    const matchesCity = (hotel.adress || "")
      .toLowerCase()
      .includes(filters.city.toLowerCase());
    const matchesMaxScore = hotel.pointOfUsers <= filters.maxScore;

    return matchesName && matchesMinPrice && matchesMaxPrice && matchesCity && matchesMaxScore;
  });

  const sortedHotels = sortOption
    ? [...filteredHotels].sort((a, b) => {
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
    : filteredHotels;

  return (
    <div className="hotelsBody" style={{ display: "flex", gap: "20px" }}>
      {/* Sidebar Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", minWidth: "250px" }}>
        <SortingSidebar
          sortOption={sortOption}
          setSortOption={setSortOption}
          sortFields={sortFields}
        />
        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
          fields={fields}
        />
      </div>

      {/* Hotels List */}
      <div style={{ flex: 1 }}>
        <h1>Hotels</h1>
        {sortedHotels.length === 0 ? (
          <p>No hotels found</p>
        ) : (
          <ul>
            {sortedHotels.map(hotel => (
              <li key={hotel._id}>
                <Link
                    to={`/hotels/${hotel._id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                  <img
                  src={
                    hotel.images && hotel.images.length > 0
                      ? hotel.images[0]
                      : "https://picsum.photos/600/400?random"
                    }
                    alt={hotel.hotelName}
                  />

                  <h2>{hotel.hotelName}</h2>

                  <p>Address: {hotel.adress}</p>

                  <p>Price: ${hotel.price}</p>

                  <p>Score: {hotel.pointOfUsers}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Hotels;