import React, { useState, useEffect } from "react";
import "./Hero.css";

const StatCard = ({ value, label, icon }) => (
  <div className="hero__stat">
    <span className="hero__stat-icon">{icon}</span>
    <div className="hero__stat-content">
      <span className="hero__stat-value">{value}</span>
      <span className="hero__stat-label">{label}</span>
    </div>
  </div>
);

function Hero() {
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const splitText = (text, className) => {
    return text.split("").map((char, index) => (
      <span
        key={index}
        className={`${className} ${isAnimated ? `${className}--visible` : ""}`}
        style={{ animationDelay: `${0.5 + index * 0.04}s` }}
        aria-hidden="true"
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__bg-gradient" />
        <div className="hero__bg-orb hero__bg-orb--gold" />
        <div className="hero__bg-orb hero__bg-orb--red" />
        <div className="hero__bg-orb hero__bg-orb--warm" />
        <div className="hero__bg-pattern" />
      </div>

      <div className="hero__wrapper">
        <div className="hero__container">
          <div className={`hero__badge ${isAnimated ? "hero__badge--visible" : ""}`}>
            <span className="hero__badge-dot" />
            <span className="hero__badge-text">Peshawar's Finest Cheese Experience</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-line hero__title-line--brand">
              {splitText("CHEEZIOUS", "hero__letter")}
            </span>
            <span className="hero__title-line hero__title-line--location">
              {splitText("PESHAWAR", "hero__letter hero__letter--gold")}
            </span>
            <span className="u-sr-only">Cheezious Peshawar</span>
          </h1>

          <div className={`hero__divider ${isAnimated ? "hero__divider--visible" : ""}`} aria-hidden="true" />

          <p className={`hero__description ${isAnimated ? "hero__description--visible" : ""}`}>
            Indulge in our handcrafted cheesy creations, where every bite
            tells a story of passion, quality, and the rich culinary
            heritage of Peshawar.
          </p>

          <div className={`hero__actions ${isAnimated ? "hero__actions--visible" : ""}`}>
            <a href="#order" className="u-btn-primary hero__btn-primary">
              <span>Order Now</span>
              <span className="hero__btn-icon" aria-hidden="true">→</span>
            </a>
            <a href="#menu" className="hero__btn-secondary">Explore Menu</a>
          </div>

          <div className={`hero__stats ${isAnimated ? "hero__stats--visible" : ""}`}>
            <StatCard value="4.8" label="Customer Rating" icon="★" />
            <div className="hero__stats-divider" />
            <StatCard value="30 Min" label="Fast Delivery" icon="⏱" />
            <div className="hero__stats-divider" />
            <StatCard value="50+" label="Cheese Varieties" icon="🧀" />
          </div>
        </div>

        {/* Food Image Section */}
        <div className={`hero__image-section ${isAnimated ? "hero__image-section--visible" : ""}`}>
          <div className="hero__image-glow" />
          <div className="hero__image-ring" />
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
            alt="Delicious cheese pizza from Cheezious Peshawar"
            className="hero__image"
            loading="eager"
          />
          <div className="hero__image-badge">
            <span className="hero__image-badge-icon">🔥</span>
            <span className="hero__image-badge-text">Best Seller</span>
          </div>
        </div>
      </div>

      <div className={`hero__scroll ${isAnimated ? "hero__scroll--visible" : ""}`} aria-hidden="true">
        <span className="hero__scroll-text">Scroll</span>
        <div className="hero__scroll-line">
          <div className="hero__scroll-dot" />
        </div>
      </div>
    </section>
  );
}

export default Hero;