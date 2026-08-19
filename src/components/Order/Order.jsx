import React, { useState, useEffect, useRef } from "react";
import "./Order.css";

function Order() {
  const [isVisible, setIsVisible] = useState(false);
  const [orderType, setOrderType] = useState("delivery");
  const [isPlaced, setIsPlaced] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsPlaced(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setIsPlaced(false), 4000);
  };

  const quickPicks = [
    { name: "Cheese Pizza", price: "Rs. 1,299", emoji: "🍕" },
    { name: "Zinger Burger", price: "Rs. 899", emoji: "🍔" },
    { name: "Loaded Fries", price: "Rs. 499", emoji: "🍟" },
    { name: "Family Deal", price: "Rs. 4,499", emoji: "📦" }
  ];

  const steps = [
    { num: "01", title: "Choose Items", desc: "Pick from our menu" },
    { num: "02", title: "Add Details", desc: "Name, address, phone" },
    { num: "03", title: "Confirm Order", desc: "Pay on delivery" },
    { num: "04", title: "Enjoy!", desc: "Hot food at your door" }
  ];

  return (
    <section id="order" className="order" ref={sectionRef}>
      {/* Success Banner */}
      <div className={`order__success-banner ${isPlaced ? "order__success-banner--show" : ""}`}>
        <span className="order__success-banner-icon">✓</span>
        <div>
          <p className="order__success-banner-title">Order Placed Successfully!</p>
          <p className="order__success-banner-text">Our rider will contact you shortly. Estimated delivery: 30 minutes.</p>
        </div>
      </div>

      <div className="order__container">

        <div className="order__header">
          <span className="order__subtitle">Order Now</span>
          <h2 className="order__title">Ready to <span className="order__title-accent">Feast?</span></h2>
          <p className="order__description">
            Place your order in seconds and get hot, cheesy food delivered straight to your doorstep.
          </p>
        </div>

        {/* How It Works Steps */}
        <div className="order__steps">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`order__step ${isVisible ? "order__step--visible" : ""}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <span className="order__step-num">{step.num}</span>
              <h4 className="order__step-title">{step.title}</h4>
              <p className="order__step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="order__main">

          {/* Order Form */}
          <div className={`order__form-wrapper ${isVisible ? "order__form-wrapper--visible" : ""}`}>
            
            {/* Delivery / Takeaway Toggle */}
            <div className="order__toggle">
              <button
                className={`order__toggle-btn ${orderType === "delivery" ? "order__toggle-btn--active" : ""}`}
                onClick={() => setOrderType("delivery")}
                type="button"
              >
                🛵 Delivery
              </button>
              <button
                className={`order__toggle-btn ${orderType === "takeaway" ? "order__toggle-btn--active" : ""}`}
                onClick={() => setOrderType("takeaway")}
                type="button"
              >
                🏪 Takeaway
              </button>
            </div>

            <form className="order__form" onSubmit={handlePlaceOrder}>
              <div className="order__form-group">
                <label htmlFor="order-name" className="order__form-label">Full Name *</label>
                <input
                  type="text"
                  id="order-name"
                  className="order__form-input"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="order__form-group">
                <label htmlFor="order-phone" className="order__form-label">Phone Number *</label>
                <input
                  type="tel"
                  id="order-phone"
                  className="order__form-input"
                  placeholder="+92 300 1234567"
                  required
                />
              </div>

              {orderType === "delivery" && (
                <div className="order__form-group">
                  <label htmlFor="order-address" className="order__form-label">Delivery Address *</label>
                  <input
                    type="text"
                    id="order-address"
                    className="order__form-input"
                    placeholder="House #, Street, Area, Peshawar"
                    required
                  />
                </div>
              )}

              <div className="order__form-group">
                <label htmlFor="order-note" className="order__form-label">Special Instructions</label>
                <textarea
                  id="order-note"
                  className="order__form-textarea"
                  placeholder="Extra cheese, no onions, etc."
                  rows="3"
                />
              </div>

              <button type="submit" className="u-btn-primary order__form-btn">
                <span>Place Order</span>
                <span aria-hidden="true">→</span>
              </button>

              <p className="order__form-note">💡 Pay on delivery. Cash or JazzCash accepted.</p>
            </form>
          </div>

          {/* Quick Picks Sidebar */}
          <div className={`order__sidebar ${isVisible ? "order__sidebar--visible" : ""}`}>
            <h3 className="order__sidebar-title">🔥 Quick Picks</h3>
            <p className="order__sidebar-sub">Most ordered items right now</p>
            
            <div className="order__picks">
              {quickPicks.map((item, index) => (
                <div key={index} className="order__pick">
                  <span className="order__pick-emoji">{item.emoji}</span>
                  <div className="order__pick-info">
                    <span className="order__pick-name">{item.name}</span>
                    <span className="order__pick-price">{item.price}</span>
                  </div>
                  <button className="order__pick-add" type="button" aria-label={`Add ${item.name}`}>
                    +
                  </button>
                </div>
              ))}
            </div>

            {/* Delivery Info Card */}
            <div className="order__delivery-info">
              <div className="order__delivery-row">
                <span className="order__delivery-icon">🛵</span>
                <div>
                  <span className="order__delivery-label">Free Delivery</span>
                  <span className="order__delivery-text">On orders above Rs. 1,500</span>
                </div>
              </div>
              <div className="order__delivery-row">
                <span className="order__delivery-icon">⏱</span>
                <div>
                  <span className="order__delivery-label">Fast Delivery</span>
                  <span className="order__delivery-text">Average 25-35 minutes</span>
                </div>
              </div>
              <div className="order__delivery-row">
                <span className="order__delivery-icon">🔒</span>
                <div>
                  <span className="order__delivery-label">Secure Payment</span>
                  <span className="order__delivery-text">Cash or JazzCash</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Order;