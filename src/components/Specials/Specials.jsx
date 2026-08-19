import React, { useState, useEffect, useRef } from "react";
import "./Specials.css";

function Specials() {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 23);
    endTime.setMinutes(endTime.getMinutes() + 59);
    endTime.setSeconds(endTime.getSeconds() + 59);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = endTime - now;
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const deals = [
    {
      id: 1,
      name: "Midnight Cheese Feast",
      description: "2 Large Pizzas + Garlic Bread + 1.5L Drink",
      originalPrice: "Rs. 3,500",
      dealPrice: "Rs. 2,199",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80",
      tag: "Midnight Deal",
      isFeatured: true
    },
    {
      id: 2,
      name: "Cheese Burger Combo",
      description: "2 Burgers + Fries + 2 Drinks",
      originalPrice: "Rs. 2,200",
      dealPrice: "Rs. 1,499",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
      tag: "Combo",
      isFeatured: false
    },
    {
      id: 3,
      name: "Family Pizza Box",
      description: "3 Medium Pizzas + 1.5L Drink Free",
      originalPrice: "Rs. 4,200",
      dealPrice: "Rs. 2,999",
      image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80",
      tag: "Family",
      isFeatured: false
    },
    {
      id: 4,
      name: "Cheese Overload Fries",
      description: "Loaded Fries + Chicken Wings + Dip",
      originalPrice: "Rs. 1,400",
      dealPrice: "Rs. 899",
      image: "https://images.unsplash.com/photo-1630431341973-02e1b662ec35?w=400&q=80",
      tag: "Sides Deal",
      isFeatured: false
    }
  ];

  const padZero = (num) => String(num).padStart(2, "0");

  return (
    <section id="specials" className="specials" ref={sectionRef}>
      <div className="specials__container">
        
        <div className="specials__header">
          <span className="specials__subtitle">Limited Time</span>
          <h2 className="specials__title">Today's <span className="specials__title-accent">Hot Deals</span></h2>
          <p className="specials__description">
            Don't miss out on these incredible offers. Available for a limited time only!
          </p>
          
          {/* Countdown Timer */}
          <div className="specials__timer">
            <span className="specials__timer-label">Offer ends in:</span>
            <div className="specials__timer-boxes">
              <div className="specials__timer-box">
                <span className="specials__timer-num">{padZero(timeLeft.hours)}</span>
                <span className="specials__timer-unit">Hours</span>
              </div>
              <span className="specials__timer-sep">:</span>
              <div className="specials__timer-box">
                <span className="specials__timer-num">{padZero(timeLeft.minutes)}</span>
                <span className="specials__timer-unit">Mins</span>
              </div>
              <span className="specials__timer-sep">:</span>
              <div className="specials__timer-box">
                <span className="specials__timer-num">{padZero(timeLeft.seconds)}</span>
                <span className="specials__timer-unit">Secs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Deal */}
        <div className={`specials__featured ${isVisible ? "specials__featured--visible" : ""}`}>
          {deals.filter(d => d.isFeatured).map((deal) => (
            <div key={deal.id} className="specials__featured-card">
              <div className="specials__featured-image-wrap">
                <img src={deal.image} alt={deal.name} className="specials__featured-image" loading="lazy" />
                <div className="specials__featured-overlay" />
                <span className="specials__featured-tag">{deal.tag}</span>
              </div>
              <div className="specials__featured-content">
                <h3 className="specials__featured-name">{deal.name}</h3>
                <p className="specials__featured-desc">{deal.description}</p>
                <div className="specials__featured-pricing">
                  <span className="specials__featured-original">{deal.originalPrice}</span>
                  <span className="specials__featured-price">{deal.dealPrice}</span>
                </div>
                <a href="#order" className="u-btn-primary specials__featured-btn">
                  Grab This Deal
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Other Deals Grid */}
        <div className="specials__grid">
          {deals.filter(d => !d.isFeatured).map((deal, index) => (
            <div
              key={deal.id}
              className={`specials__card ${isVisible ? "specials__card--visible" : ""}`}
              style={{ transitionDelay: `${0.2 + index * 0.15}s` }}
            >
              <div className="specials__card-image-wrap">
                <img src={deal.image} alt={deal.name} className="specials__card-image" loading="lazy" />
                <span className="specials__card-tag">{deal.tag}</span>
              </div>
              <div className="specials__card-content">
                <h4 className="specials__card-name">{deal.name}</h4>
                <p className="specials__card-desc">{deal.description}</p>
                <div className="specials__card-pricing">
                  <span className="specials__card-original">{deal.originalPrice}</span>
                  <span className="specials__card-price">{deal.dealPrice}</span>
                </div>
                <button className="specials__card-btn" type="button">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Specials;