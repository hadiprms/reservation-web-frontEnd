import { Link } from "react-router-dom";
import Button from "../../../generics/button";
import Input from "../../../generics/input";
import "../../../styles/homeBody.css";
import { useEffect, useState } from "react";
import HeroSlider from "./heroSlider";
import { Search } from "lucide-react";

const HomeBody = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Scroll animation hook
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".scroll-fade, .scroll-zoom"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
    }
  };

  return (
    <>
      {/* Search Field */}
      <div className="search-bar">
        <div className="search-wrapper">
          <Input
            placeholder="Search hotels, tours, or destinations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button
            onClick={handleSearch}
            className="search-btn"
            text={<Search size={20} />} //search icon instead of text
          />
        </div>
      </div>

      <HeroSlider />

      <div className="homeDescription scroll-fade">
        <div className="homeDescription-image">
          <img
            src="/Dubai-City-Tour-Atlantis-The-Palm-Happy-Couple-qro75k1c16if2dwmpad34pmii2c5sqykn57r6bv4uk.webp"
            alt="Dubai Tour"
          />
        </div>

        <div className="homeDescription-text">
          <h1>Explore. Book. Enjoy.</h1>
          <p>
            Welcome to your ultimate travel companion! Discover unforgettable
            adventures, reserve top-rated hotels, and book guided tours — all
            in one place. Whether you're planning a weekend escape or a dream
            vacation, we make it simple, fast, and stress-free.
          </p>
          <Button
            text="Start Your Journey 🚀"
            type="submit"
            style={{ padding: "12px 24px", fontWeight: "bold" }}
          />
        </div>
      </div>

      <div className="homeBody-headline">
        <h1>Your Next Adventure Starts Here — Pick a Hotel or Tour to Begin</h1>
      </div>

      <div className="homeBody">
        <div className="image-wrapper scroll-zoom">
          <Link to={"/tours"}>
            <img
              src="/depositphotos_35708235-stock-photo-travel-and-trip.jpg"
              alt="Tours"
            />
            <div className="overlay-text">Explore Tours</div>
          </Link>
        </div>

        <div className="image-wrapper scroll-zoom">
          <Link to={"/hotels"}>
            <img src="/hotel-reservation-services.jpg" alt="Hotels" />
            <div className="overlay-text">Discover Hotels</div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default HomeBody;