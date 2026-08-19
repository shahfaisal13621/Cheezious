import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Menu from "./components/Menu/Menu";
import About from "./components/About/About";
import Specials from "./components/Specials/Specials";
import Order from "./components/Order/Order";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="loader">
        <div className="loader__content">
          <span className="loader__brand">Cheezious</span>
          <div className="loader__bar">
            <div className="loader__bar-fill" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Specials />
      <Order />
      <Contact />
      <Footer />
    </>
  );
}

export default App;