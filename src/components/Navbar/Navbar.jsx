import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";

const NavLink = ({ href, children, onClick, isActive }) => (
  <li className="navbar__menu-item">
    <a
      href={href}
      className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
      onClick={onClick}
    >
      {children}
    </a>
  </li>
);

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
      prevScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track which section is in view
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const navLinks = [
    { href: "#home", label: "Home", id: "home" },
    { href: "#menu", label: "Menu", id: "menu" },
    { href: "#about", label: "About", id: "about" },
    { href: "#specials", label: "Specials", id: "specials" },
    { href: "#contact", label: "Contact", id: "contact" }
  ];

  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <nav className="navbar__container">
        <a href="#" className="navbar__logo">
          <span className="navbar__logo-brand">Cheezious</span>
          <span className="navbar__logo-location">Peshawar</span>
        </a>

        <ul className="navbar__menu">
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              href={link.href}
              isActive={activeSection === link.id}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
        </ul>

        <a href="#order" className="navbar__cta u-btn-primary">Order Now</a>

        <button
          className={`navbar__hamburger ${isMenuOpen ? "navbar__hamburger--active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          type="button"
        >
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </nav>

      <div className={`navbar__mobile-menu ${isMenuOpen ? "navbar__mobile-menu--open" : ""}`}>
        <div className="navbar__mobile-content">
          <div className="navbar__mobile-divider" />
          <ul className="navbar__mobile-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`navbar__mobile-link ${activeSection === link.id ? "navbar__mobile-link--active" : ""}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#order" className="navbar__mobile-cta u-btn-primary u-btn-full" onClick={closeMenu}>Order Now</a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;