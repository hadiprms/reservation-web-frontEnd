import React, { useEffect, useState } from "react";
import "../../styles/userProfile.css";
import { Link } from "react-router-dom"; // <-- Add this for routing

const Profile = () => {
  const [user, setUser] = useState(null);
  const [tours, setTours] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  // Back-end url
  const API_BASE = "http://localhost:3000";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };

        const [userRes, tourRes, hotelRes] = await Promise.all([
          fetch(`${API_BASE}/users/me`, { headers }),
          fetch(`${API_BASE}/my-tourReservations`, { headers }),
          fetch(`${API_BASE}/my-hotelReservations`, { headers }),
        ]);

        const userData = await userRes.json();
        const tourData = await tourRes.json();
        const hotelData = await hotelRes.json();

        setUser(userData);
        setTours(tourData);
        setHotels(hotelData);
      } catch (err) {
        console.error("Error fetching profile data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Failed to load profile.</p>;

  return (
    <div className="profile-con">
      {/* --- User Info Card --- */}
      <div className="profile-card user-info">
        <div className="profile-header">
          {/* Profile Picture */}
          <img
            src={user.profilePic || "/default-avatar.png"} // fallback image
            alt="Profile"
            className="profile-pic"
          />

          {/* Name and Email */}
          <div className="user-details">
            <h2>
              {user.firstName} {user.lastName}
            </h2>
            <p>{user.email}</p>
          </div>
        </div>

        {/* Edit Profile Button */}
        <Link to={`/edit/me/${user._id}`} className="edit-btn-link">
          Edit Profile
        </Link>
      </div>

      {/* --- Reservation Cards --- */}
      <div className="reservation-section">
        {/* --- Tour Reservations --- */}
        <div className="profile-card reservation-card">
          <h3>Tour Reservations</h3>
          {tours.length === 0 ? (
            <p>No tour reservations found.</p>
          ) : (
            <ul className="reservation-list">
              {tours.map((res, index) => (
                <li key={index}>
                  <strong>{res.tourId?.title || "Tour"}</strong>
                  <br />
                  From: {new Date(res.bookTime).toLocaleDateString()}
                  <br />
                  To: {new Date(res.exitTime).toLocaleDateString()}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* --- Hotel Reservations --- */}
        <div className="profile-card reservation-card">
          <h3>Hotel Reservations</h3>
          {hotels.length === 0 ? (
            <p>No hotel reservations found.</p>
          ) : (
            <ul className="reservation-list">
              {hotels.map((res, index) => (
                <li key={index}>
                  <strong>{res.hotelId?.hotelName || "Hotel"}</strong>
                  <br />
                  From: {new Date(res.bookTime).toLocaleDateString()}
                  <br />
                  To: {new Date(res.exitTime).toLocaleDateString()}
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