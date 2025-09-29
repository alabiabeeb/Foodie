import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Fotter"

const Shop = () => {
  const [popup, setPopup] = useState(null); // track popup message

  const meals = [
    { id: 1, name: "Cheese Pizza", price: 12, img: "public/pizza.avif" },
    { id: 2, name: "Beef Burger", price: 10, img: "public/burger.jpeg" },
    { id: 3, name: "Healthy Salad", price: 8, img: "public/salad.avif" },
    { id: 4, name: "Fresh Juice", price: 6, img: "public/juice.webp" },
    { id: 5, name: "Pasta Special", price: 14, img: "public/pasta.webp" },
    { id: 6, name: "Grilled Chicken", price: 15, img: "public/chicken.jpg" },
    { id: 7, name: "French Fries", price: 5, img: "public/fries.jpg" },
    { id: 8, name: "Ice Cream Sundae", price: 7, img: "public/icecream.webp" },
    { id: 9, name: "Veggie Wrap", price: 9, img: "public/wrap.jpg" },
    { id: 10, name: "Steak & Mash", price: 20, img: "public/steak.webp" },
    { id: 11, name: "Chicken Shawarma", price: 11, img: "public/shawarma.jpg" },
    { id: 12, name: "Sushi Platter", price: 18, img: "public/sushi.jpg" },
    { id: 13, name: "Tacos", price: 9, img: "public/tacos.jpg" },
    { id: 14, name: "BBQ Ribs", price: 22, img: "public/ribs.jpg" },
    { id: 15, name: "Seafood Paella", price: 25, img: "public/paella.jpeg" },
    { id: 16, name: "Pancakes", price: 8, img: "public/pancakes.webp" },
    { id: 17, name: "Waffles", price: 9, img: "public/waffles.jpg" },
    { id: 18, name: "Hotdog Combo", price: 7, img: "public/hotdog.jpeg" },
    { id: 19, name: "Chicken Nuggets", price: 6, img: "public/nuggets.jpg" },
    { id: 20, name: "Chocolate Cake", price: 10, img: "public/cake.avif" },
  ];

  const addToCart = (meal) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === meal.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...meal, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // show popup
    setPopup(`${meal.name} added to cart 🛒`);
    setTimeout(() => setPopup(null), 2000); // hide after 2s
  };

  return (
     <>
    <div>
      <Header />

      {/* Shop Section */}
      <section className="shop">
        <h2>🍽 Our Menu</h2>
        <p className="shop-subtitle">
          Explore our delicious meals freshly made for you.
        </p>

        <div className="shop-grid">
          {meals.map((meal) => (
            <div key={meal.id} className="shop-card">
              <img src={meal.img} alt={meal.name} />
              <h3>{meal.name}</h3>
              <p className="price">${meal.price}</p>
              <button className="add-btn" onClick={() => addToCart(meal)}>
                <i className="fas fa-cart-plus"></i> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Popup Notification */}
      {popup && <div className="popup">{popup}</div>}
    </div>
    <Footer/>
   </>
  );
};

export default Shop;
