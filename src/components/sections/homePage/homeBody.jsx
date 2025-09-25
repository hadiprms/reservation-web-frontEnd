import { Link } from "react-router-dom";
import Button from "../../../generics/button";
import "../../../styles/homeBody.css";
import { useEffect } from "react";
import HeroSlider from "./heroSlider";

const HomeBody = () => {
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

  return (
    <>
      <HeroSlider/>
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