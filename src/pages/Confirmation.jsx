import React from "react";
import Header from "../components/Header";
import Footer from "../components/Fotter";
import { Link } from "react-router-dom";

const Confirmation = () => {
  return (
    <div>
      <Header />

      <section className="confirmation">
        <div className="confirmation-box">
          <h2>✅ Order Confirmed!</h2>
          <p>Thank you for your purchase. Your delicious food is on the way 🚴‍♂️💨</p>
          
          <div className="confirmation-actions">
            <Link to="/shop">
              <button className="back-btn">Continue Shopping</button>
            </Link>
            <Link to="/">
              <button className="home-btn">Go to Home</button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Confirmation;
