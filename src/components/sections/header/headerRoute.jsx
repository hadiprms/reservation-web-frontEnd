import { Link, useNavigate } from "react-router-dom";
import Button from "../../../generics/button";
import "../../../styles/header.css";
import { useEffect, useState, useRef } from "react";
import { useAuth } from "../../../common/authContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Show confirmation modal
  const handleLogoutClick = () => {
    setShowConfirm(true);
  };

  // Confirm and logout
  const handleConfirmLogout = () => {
    logout();
    navigate("/");
    setShowConfirm(false);
    setMenuOpen(false);
  };

  return (
    <>
      <div className={`header ${isScrolled ? "scrolled" : ""}`}>
        <div className="webLogo">
          <Link to={"/"}>ReserveRadar</Link>
        </div>

        <div className="header-right">
          <Link to={"/contact"}>
            <Button text="Contact us" className="header-buttons" />
          </Link>

          {user ? (
            <div className="profile-container" ref={menuRef}>
              {/* Profile Picture */}
              <img
                src={
                  user.profilePicture ||
                  "/instagram-default-profile-picture-11562973083brycehrmyv.png"
                }
                alt="Profile"
                className="profile-picture"
                onClick={() => setMenuOpen(!menuOpen)}
              />

              {/* Dropdown Menu */}
              {menuOpen && (
                <div className="profile-dropdown">
                  <Link to="/profile" onClick={() => setMenuOpen(false)}>
                    Profile
                  </Link>

                  <Button
                    text="Logout"
                    onClick={handleLogoutClick}
                    className="logout-button"
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to={"/login"}>
                <Button text="Login" className="header-buttons" />
              </Link>
              <Link to={"/signup"}>
                <Button text="Sign up" className="header-buttons" />
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-box">
            <p>Are you sure you want to log out?</p>
            <div className="confirm-actions">
              <Button text="Cancel" onClick={() => setShowConfirm(false)} className="conformation-logout-button" />
              <Button
                text="Logout"
                onClick={handleConfirmLogout}
                className="conformation-logout-button"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;