import React, { useState, useEffect, useRef } from "react";
import "./Contact.css";

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: "📍",
      title: "Visit Us",
      lines: ["University Road, Near Islamia College", "Peshawar, KPK, Pakistan"]
    },
    {
      icon: "📞",
      title: "Call Us",
      lines: ["+92 300 1234567", "+92 91 1234567"]
    },
    {
      icon: "⏰",
      title: "Opening Hours",
      lines: ["Mon - Thu: 12 PM - 12 AM", "Fri - Sun: 12 PM - 2 AM"]
    },
    {
      icon: "📧",
      title: "Email Us",
      lines: ["order@cheeziouspesh.com", "info@cheeziouspesh.com"]
    }
  ];

  const socials = [
    { name: "Facebook", icon: "f" },
    { name: "Instagram", icon: "in" },
    { name: "TikTok", icon: "tt" },
    { name: "WhatsApp", icon: "wa" }
  ];

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="contact__container">

        <div className="contact__header">
          <span className="contact__subtitle">Get In Touch</span>
          <h2 className="contact__title">We'd Love to <span className="contact__title-accent">Hear From You</span></h2>
          <p className="contact__description">
            Have a question, feedback, or want to place a bulk order? Reach out to us and we'll get back to you ASAP.
          </p>
        </div>

        {/* Info Cards */}
        <div className="contact__info-grid">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className={`contact__info-card ${isVisible ? "contact__info-card--visible" : ""}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <span className="contact__info-icon">{info.icon}</span>
              <h4 className="contact__info-title">{info.title}</h4>
              {info.lines.map((line, i) => (
                <p key={i} className="contact__info-text">{line}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Form + Map Row */}
        <div className="contact__bottom">
          
          {/* Form */}
          <div className={`contact__form-wrapper ${isVisible ? "contact__form-wrapper--visible" : ""}`}>
            <h3 className="contact__form-title">Send Us a Message</h3>
            
            {isSubmitted ? (
              <div className="contact__success">
                <span className="contact__success-icon">✓</span>
                <p className="contact__success-text">Message sent successfully!</p>
                <p className="contact__success-sub">We'll get back to you soon.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-row">
                  <div className="contact__form-group">
                    <label htmlFor="name" className="contact__form-label">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="contact__form-input"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="contact__form-group">
                    <label htmlFor="email" className="contact__form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="contact__form-input"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="contact__form-group">
                  <label htmlFor="phone" className="contact__form-label">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="contact__form-input"
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact__form-group">
                  <label htmlFor="message" className="contact__form-label">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="contact__form-textarea"
                    placeholder="Tell us what you need..."
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="u-btn-primary contact__form-btn">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Map Placeholder */}
          <div className={`contact__map-wrapper ${isVisible ? "contact__map-wrapper--visible" : ""}`}>
            <div className="contact__map">
              <div className="contact__map-placeholder">
                <span className="contact__map-pin">📍</span>
                <p className="contact__map-text">University Road, Peshawar</p>
                <a
                  href="https://maps.google.com/?q=University+Road+Peshawar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__map-link"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact__socials">
              <span className="contact__socials-label">Follow Us</span>
              <div className="contact__socials-links">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="contact__social-link"
                    aria-label={social.name}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;