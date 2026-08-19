import React, { useState, useEffect } from "react";
import "./Footer.css";

function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const menuLinks = [
    { label: "Cheese Pizza", href: "#menu" },
    { label: "Burgers", href: "#menu" },
    { label: "Loaded Fries", href: "#menu" },
    { label: "Family Deals", href: "#specials" },
    { label: "Sides & Drinks", href: "#menu" }
  ];

  const companyLinks = [
    { label: "About Us", href: "#about" },
    { label: "Our Story", href: "#about" },
    { label: "Careers", href: "#" },
    { label: "Franchise", href: "#" },
    { label: "Blog", href: "#" }
  ];

  const supportLinks = [
    { label: "Contact Us", href: "#contact" },
    { label: "Order Online", href: "#order" },
    { label: "FAQs", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" }
  ];

  const socials = [
    { name: "Facebook", icon: "f" },
    { name: "Instagram", icon: "in" },
    { name: "TikTok", icon: "tt" },
    { name: "WhatsApp", icon: "wa" },
    { name: "YouTube", icon: "yt" }
  ];

  return (
    <footer className="footer">
      {/* Back to Top Button */}
      <button
        className={`footer__top-btn ${showTopBtn ? "footer__top-btn--show" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        type="button"
      >
        <span>↑</span>
      </button>

      <div className="footer__container">
        
        {/* Top Section: Newsletter */}
        <div className="footer__newsletter">
          <div className="footer__newsletter-content">
            <h3 className="footer__newsletter-title">Get 10% Off Your First Order</h3>
            <p className="footer__newsletter-text">
              Subscribe to our newsletter for exclusive deals, new menu alerts, and cheesy updates.
            </p>
          </div>
          <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="footer__newsletter-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email for newsletter"
            />
            <button type="submit" className="footer__newsletter-btn">
              {isSubscribed ? "Subscribed ✓" : "Subscribe"}
            </button>
          </form>
        </div>

        {/* Divider */}
        <div className="footer__divider" aria-hidden="true" />

        {/* Main Footer Grid */}
        <div className="footer__grid">
          
          {/* Brand Column */}
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <span className="footer__logo-brand">Cheezious</span>
              <span className="footer__logo-location">Peshawar</span>
            </a>
            <p className="footer__brand-text">
              Peshawar's favorite cheese-loaded destination. Handcrafted food,
              premium ingredients, and unforgettable flavors since 2019.
            </p>
            <div className="footer__socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="footer__social-link"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Menu Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Menu</h4>
            <ul className="footer__links">
              {menuLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul className="footer__links">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Support</h4>
            <ul className="footer__links">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="footer__divider" aria-hidden="true" />

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Cheezious Peshawar. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link">Privacy</a>
            <a href="#" className="footer__bottom-link">Terms</a>
            <a href="#" className="footer__bottom-link">Sitemap</a>
          </div>
          <p className="footer__made-with">
            Made with <span className="footer__heart">♥</span> in Peshawar
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;