import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "../../../styles/heroSlider.css";

const HeroSlider = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Overlay opacity increases with scroll
  const overlayOpacity = Math.min(scrollY / 400, 1);

  return (
    <div className="hero-slider">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="hero-swiper"
      >
        <SwiperSlide>
          <img src="https://picsum.photos/600/401?random" alt="Dubai Skyline" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/600/400?random" alt="Beach Resort" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/600/399?random" alt="Adventure Tours" />
        </SwiperSlide>
      </Swiper>

      {/* Dark overlay with scroll-based opacity */}
      <div
        className="hero-overlay"
        style={{ opacity: overlayOpacity }}
      ></div>

      <div className="hero-content">
        <h1>Find Your Perfect Getaway</h1>
        <p>Hotels, tours, and experiences — all in one place</p>
      </div>
    </div>
  );
};

export default HeroSlider;