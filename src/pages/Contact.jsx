import React from "react";
import Header from "../components/Header";
import Footer from "../components/Fotter";
import { IoCall } from "react-icons/io5";


const Contact = () => {
  return (
    <div>
      <Header />

      <section className="contact">
        <div className="contact-container">
          <div className="contact-info">
            <h2><IoCall/>Contact Us</h2>
            <p>We’d love to hear from you! Reach out anytime.</p>

            <ul>
              <li><strong>Address:</strong> 123 Foodie Street, Lagos, NG</li>
              <li><strong>Email:</strong> support@foodie.com</li>
              <li><strong>Phone:</strong> +234 800 123 4567</li>
            </ul>
          </div>

          <div className="contact-form">
            <h3>Send us a Message</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
