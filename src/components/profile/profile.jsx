import React, { useEffect, useState } from "react";
import "../../styles/userProfile.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../common/authContext";

const Profile = () => {
  const { user, fetchWithAuth } = useAuth();
  const [tours, setTours] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const [tourRes, hotelRes] = await Promise.all([
          fetchWithAuth("/my-tourReservations"),
          fetchWithAuth("/my-hotelReservations"),
        ]);

        const tourData = await tourRes.json();
        const hotelData = await hotelRes.json();

        setTours(tourData);
        setHotels(hotelData);
      } catch (err) {
        console.error("Error fetching reservations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, [fetchWithAuth]);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Failed to load profile.</p>;

  return (
    <div className="profile-con">
      {/* --- User Info Card --- */}
      <div className="profile-card user-info">
        <div className="profile-header">
          <img
            src={user.profilePic || "/instagram-default-profile-picture-11562973083brycehrmyv.png"}
            alt="Profile"
            className="profile-pic"
          />

          <div className="user-details">
            <h2>{user.firstName} {user.lastName}</h2>
            <p>{user.email}</p>
          </div>
        </div>

        <Link to={`/edit/me/${user._id}`} className="edit-btn-link">
          Edit Profile
        </Link>
      </div>

      {/* --- Reservation Cards --- */}
      <div className="reservation-section">
        <div className="profile-card reservation-card">
          <h3>Tour Reservations</h3>
          {tours.length === 0 ? (
            <p>No tour reservations found.</p>
          ) : (
            <ul className="reservation-list">
              {tours.map((res, index) => (
                <li key={index}>
                  <strong>{res.tourId?.title || "Tour"}</strong><br />
                  From: {new Date(res.tourId?.timeToGo).toLocaleDateString()}<br />
                  To: {new Date(res.tourId?.timeToBack).toLocaleDateString()}<br />
                  Reservation date: {new Date(res.reservationDate).toLocaleDateString()}<br />
                  Amount paid: ${res.tourPrice}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="profile-card reservation-card">
          <h3>Hotel Reservations</h3>
          {hotels.length === 0 ? (
            <p>No hotel reservations found.</p>
          ) : (
            <ul className="reservation-list">
              {hotels.map((res, index) => (
                <li key={index}>
                  <strong>{res.hotelId?.hotelName || "Hotel"}</strong><br />
                  From: {new Date(res.bookTime).toLocaleDateString()}<br />
                  To: {new Date(res.exitTime).toLocaleDateString()}<br />
                  Reservation date: {new Date(res.reservationDate).toLocaleDateString()}<br />
                  Amount paid: ${(res.totalPrice)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;