import React from "react";
import Header from "../components/Header";
import Footer from "../components/Fotter";

const About = () => {
  return (
    <div>
      <Header />

      <section className="about">
        <div className="about-container">
          <div className="about-text">
            <h2>🍴 About Foodie</h2>
            <p>
              Welcome to <b>Foodie</b> – your #1 destination for delicious meals,
              snacks, and drinks delivered right to your doorstep.  
            </p>
            <p>
              Our mission is simple: bring happiness to your table by serving hot,
              fresh, and healthy meals every day. Whether you’re craving pizza,
              burgers, pasta, or refreshing juice, we’ve got you covered.
            </p>
            <p>
              With Foodie, ordering food is fast, easy, and fun. We partner with
              top chefs and local restaurants to make sure you get the best taste
              and quality.
            </p>
          </div>

          <div className="about-img">
            <img src="public/about-food.png" alt="About Foodie" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
