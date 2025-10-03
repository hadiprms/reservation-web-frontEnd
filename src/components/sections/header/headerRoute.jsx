import { Link, useNavigate } from "react-router-dom";
import Button from "../../../generics/button";
import "../../../styles/header.css";
import { useEffect, useState } from "react";
import { useAuth } from "../../../common/authContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="webLogo">
        <Link to={"/"}>ReserveRadar</Link>
      </div>

      <div>
        <Link to={"/contact"}>
          <Button text="Contact us" className="header-buttons" />
        </Link>
        {user ? (
          <>
            <Link to={"/profile"}>
              <Button text="Profile" className="header-buttons" />
            </Link>
            <Button text="Logout" className="header-buttons" onClick={handleLogout} />
          </>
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
  );
};

export default Header;