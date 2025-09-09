import "../../../styles/homeBody.css";

const HomeBody = () => {
  return (
    <>
      <div className="homeBody">
        <div className="image-wrapper">
          <img src="/depositphotos_35708235-stock-photo-travel-and-trip.jpg" alt="" />
          <div className="overlay-text">Travel Adventures</div>
        </div>

        <div className="image-wrapper">
          <img src="/hotel-reservation-services.jpg" alt="" />
          <div className="overlay-text">Book Hotel</div>
        </div>
      </div>
    </>
  );
};

export default HomeBody;