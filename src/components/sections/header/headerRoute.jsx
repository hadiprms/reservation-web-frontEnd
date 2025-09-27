import { Link } from "react-router-dom";
import Button from "../../../generics/button";
import "../../../styles/header.css";
import { useEffect, useState } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="webLogo">
        <Link to={"/"}>ReserveRadar</Link>
      </div>

      <div>
        <Link to={"/contact"}>
          <Button text="Contact us" className="header-buttons" />
        </Link>
        <Link to={"/login"}>
          <Button text="Login" className="header-buttons" />
        </Link>
        <Link to={"/signup"}>
          <Button text="Sign up" className="header-buttons" />
        </Link>
      </div>
    </div>
  );
};

export default Header;