import React, { useState, useEffect, useRef } from "react";
import "./About.css";

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: "5+", label: "Years of Flavor" },
    { number: "50K+", label: "Happy Customers" },
    { number: "500+", label: "Daily Orders" },
    { number: "100%", label: "Halal & Fresh" }
  ];

  const features = [
    { icon: "🧀", title: "Premium Cheese", desc: "Imported and local cheeses blended for the perfect pull." },
    { icon: "🔥", title: "Wood-Fired Oven", desc: "Authentic cooking method for that smoky, crispy crust." },
    { icon: "🌿", title: "Fresh Ingredients", desc: "Locally sourced veggies and hand-cut every single day." }
  ];

  return (
    <section id="about" className={`about ${isVisible ? "about--visible" : ""}`} ref={sectionRef}>
      <div className="about__container">
        
        {/* Left Column: Image */}
        <div className="about__image-col">
          <div className="about__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600&q=80"
              alt="Chef preparing cheese pizza at Cheezious Peshawar"
              className="about__image"
              loading="lazy"
            />
            <div className="about__image-overlay" />
          </div>
          
          {/* Floating Experience Badge */}
          <div className="about__exp-badge">
            <span className="about__exp-number">5+</span>
            <span className="about__exp-text">Years of<br/>Excellence</span>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="about__content-col">
          <span className="about__subtitle">Our Story</span>
          <h2 className="about__title">
            Bringing Peshawar's <span className="about__title-accent">Cheese Culture</span> to Life
          </h2>
          <p className="about__text">
            Founded in the heart of Peshawar, Cheezious was born from a simple
            dream: to create the most indulgent, cheese-loaded food experience
            in the city. We combined traditional Peshawari hospitality with
            international culinary techniques.
          </p>
          <p className="about__text about__text--last">
            Every pizza is hand-stretched, every burger is freshly grilled, and
            every bite is packed with the finest quality ingredients. We don't
            just serve food — we serve memories.
          </p>

          {/* Features Grid */}
          <div className="about__features">
            {features.map((feat, index) => (
              <div key={index} className="about__feature">
                <span className="about__feature-icon">{feat.icon}</span>
                <div>
                  <h4 className="about__feature-title">{feat.title}</h4>
                  <p className="about__feature-desc">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="about__stats-bar">
        {stats.map((stat, index) => (
          <div key={index} className="about__stat-item">
            <span className="about__stat-number">{stat.number}</span>
            <span className="about__stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;