import React, { useEffect, useState } from "react";
import GetDataQuery from "../../common/getDataQuery";
import "../../styles/hotelsPage.css";
import FilterSidebar from "../filterSideBar/filterSideBar";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    minPrice: 0,
    maxPrice: 100,
    city: ""
  });

  const fields = [
    { label: "Hotel Name", name: "name", type: "text" },
    { label: "Min Price", name: "minPrice", type: "range", min: 0, max: 100 },
    { label: "Max Price", name: "maxPrice", type: "range", min: 0, max: 100 },
    { label: "City", name: "city", type: "text" }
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

  const filteredHotels = hotels.filter((hotel) => {
    const matchesName = (hotel.hotelName || "")
      .toLowerCase()
      .includes(filters.name.toLowerCase());

    const matchesMinPrice = hotel.price >= filters.minPrice;
    const matchesMaxPrice = hotel.price <= filters.maxPrice;

    const matchesCity = (hotel.adress || "")
      .toLowerCase()
      .includes(filters.city.toLowerCase());

    return matchesName && matchesMinPrice && matchesMaxPrice && matchesCity;
  });

  return (
    <div className="hotelsBody" style={{ display: 'flex', gap: '20px' }}>
      <FilterSidebar filters={filters} setFilters={setFilters} fields={fields} />
      <div style={{ flex: 1 }}>
        <h1>Hotels</h1>
        {filteredHotels.length === 0 ? (
          <p>No hotels found</p>
        ) : (
          <ul>
            {filteredHotels.map((hotel) => (
              <li key={hotel._id}>
                <img
                  src={hotel.image || "https://picsum.photos/600/400?random"}
                  alt={hotel.hotelName}
                />
                <h2>{hotel.hotelName}</h2>
                <p>address: {hotel.adress}</p>
                <p>price: {hotel.price}$</p>
                <p>score: {hotel.pointOfUsers}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Hotels;