import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Fotter";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.address) {
      alert("Please fill all details!");
      return;
    }

    // clear cart after checkout
    localStorage.removeItem("cart");
    setCart([]);
    setForm({ name: "", email: "", address: "" });

    // redirect to confirmation page
    navigate("/confirmation");
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <Header />

      <section className="checkout">
        <h2>🛒 Checkout</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="checkout-container">
            {/* Cart Summary */}
            <div className="cart-summary">
              <h3>Order Summary</h3>
              <ul>
                {cart.map((item) => (
                  <li key={item.id}>
                    {item.name} x {item.quantity} - ${item.price * item.quantity}
                  </li>
                ))}
              </ul>
              <h4>Total: ${total}</h4>
            </div>

            {/* Checkout Form */}
            <div className="checkout-form">
              <h3>Enter Your Details</h3>
              <form onSubmit={handleCheckout}>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="address"
                  placeholder="Delivery Address"
                  value={form.address}
                  onChange={handleChange}
                  required
                />
                <button type="submit">Place Order</button>
              </form>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Checkout;
