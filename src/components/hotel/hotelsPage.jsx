import React, { useEffect, useState } from "react";
import GetDataQuery from "../../common/getDataQuery";
import "../../styles/hotelsPage.css";

const Hotels = () => {
  const [hotels, setHotels] = useState([]); // state to store hotels

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const result = await GetDataQuery.fetchGetLinks("hotels");
        setHotels(result); // store result in state
      } catch (err) {
        console.error(err);
      }
    };

    fetchHotel();
  }, []);

  return (
    <div className="hotelsBody">
      <h1>Hotels</h1>
      {hotels.length === 0 ? (
        <p>No hotels found</p>
      ) : (
        <ul>
          {hotels.map((hotel) => (
            <li key={hotel._id}>
                <img
                  src={hotel.image || "https://picsum.photos/600/400?random"}
                  alt={hotel.hotelName}
                />
              <h2>{hotel.hotelName}</h2>
              <p>💰 {hotel.price} USD | ⭐ {hotel.pointOfUsers} | 📍 {hotel.adress}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Hotels;