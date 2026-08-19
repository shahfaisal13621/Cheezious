import React, { useState } from "react";
import "./Menu.css";

const menuData = [
  {
    id: 1,
    name: "Classic Cheese Pizza",
    description: "Mozzarella, cheddar, parmesan on our signature crust",
    price: "Rs. 1,299",
    category: "pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    badge: "Popular"
  },
  {
    id: 2,
    name: "Cheezious Special Burger",
    description: "Double patty, cheese burst, secret sauce, fresh veggies",
    price: "Rs. 899",
    category: "burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    badge: "Best Seller"
  },
  {
    id: 3,
    name: "Loaded Cheese Fries",
    description: "Crispy fries topped with melted cheese and jalapeños",
    price: "Rs. 499",
    category: "sides",
    image: "https://images.unsplash.com/photo-1630431341973-02e1b662ec35?w=400&q=80",
    badge: null
  },
  {
    id: 4,
    name: "Family Deal Box",
    description: "2 pizzas, 4 burgers, fries, drinks — feeds 6 people",
    price: "Rs. 4,499",
    category: "deals",
    image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=400&q=80",
    badge: "Save 30%"
  },
  {
    id: 5,
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce, grilled chicken, onions, mozzarella",
    price: "Rs. 1,499",
    category: "pizza",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80",
    badge: null
  },
  {
    id: 6,
    name: "Cheese Burst Burger",
    description: "Patty stuffed with cheese, lettuce, tomato, mayo",
    price: "Rs. 799",
    category: "burger",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80",
    badge: "New"
  },
  {
    id: 7,
    name: "Garlic Breadsticks",
    description: "Buttery garlic bread with cheese dip",
    price: "Rs. 349",
    category: "sides",
    image: "https://images.unsplash.com/photo-1619532550766-13e6a9117025?w=400&q=80",
    badge: null
  },
  {
    id: 8,
    name: "Couple Deal",
    description: "1 large pizza, 2 burgers, 2 drinks — perfect for two",
    price: "Rs. 2,499",
    category: "deals",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    badge: "Save 25%"
  }
];

const categories = [
  { id: "all", label: "All" },
  { id: "pizza", label: "Pizza" },
  { id: "burger", label: "Burgers" },
  { id: "deals", label: "Deals" },
  { id: "sides", label: "Sides" }
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all"
    ? menuData
    : menuData.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="menu">
      <div className="menu__container">
        <div className="menu__header">
          <span className="menu__subtitle">Our Menu</span>
          <h2 className="menu__title">Discover Our <span className="menu__title-accent">Cheesy</span> Creations</h2>
          <p className="menu__description">
            From wood-fired pizzas to juicy burgers, every item is crafted
            with premium ingredients and loaded with cheese.
          </p>
        </div>

        <div className="menu__tabs" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`menu__tab ${activeCategory === cat.id ? "menu__tab--active" : ""}`}
              onClick={() => setActiveCategory(cat.id)}
              role="tab"
              aria-selected={activeCategory === cat.id}
              type="button"
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="menu__grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu__card">
              <div className="menu__card-image-wrapper">
                <img
                  src={item.image}
                  alt={item.name}
                  className="menu__card-image"
                  loading="lazy"
                />
                {item.badge && (
                  <span className="menu__card-badge">{item.badge}</span>
                )}
              </div>
              <div className="menu__card-content">
                <div className="menu__card-top">
                  <h3 className="menu__card-name">{item.name}</h3>
                  <span className="menu__card-price">{item.price}</span>
                </div>
                <p className="menu__card-desc">{item.description}</p>
                <button className="menu__card-btn" type="button">
                  <span>Add to Order</span>
                  <span aria-hidden="true">+</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;