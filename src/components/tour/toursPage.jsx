import React, { useEffect, useState } from "react";
import GetDataQuery from "../../common/getDataQuery";
import "../../styles/hotelsPage.css";

const Tours = () => {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    const fetchTour = async () => {
      try {
        const result = await GetDataQuery.fetchGetLinks("tours");
        setTours(result);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTour();
  }, []);

  // helper to calculate duration
  const calculateDuration = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const diffMs = endDate - startDate; // difference in milliseconds
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (diffDays > 0 && diffHours > 0) {
      return `${diffDays} day(s) and ${diffHours} hour(s)`;
    } else if (diffDays > 0) {
      return `${diffDays} day(s)`;
    } else {
      return `${diffHours} hour(s)`;
    }
  };

  return (
    <div className="hotelsBody">
      <h1>Tours</h1>
      {tours.length === 0 ? (
        <p>No tours found</p>
      ) : (
        <ul>
          {tours.map((tour) => (
            <li key={tour._id}>
              <img
                src={tour.image || "https://picsum.photos/600/400?random"}
                alt={tour.companyName}
              />
              <h2>{tour.companyName}</h2>
              <p>
                {tour.origin} To {tour.destination}
              </p>
              <p>Capacity left: {tour.capacity}</p>
              <p>Price: {tour.price}</p>
              <p>
                Duration:{" "}
                {calculateDuration(tour.timeToGo, tour.timeToBack)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Tours;