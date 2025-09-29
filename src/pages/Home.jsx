import React from 'react'
import Header from '../components/Header'
import Footer from "../components/Fotter"
import { FaPizzaSlice, FaHamburger, FaLeaf, FaCocktail, FaFire } from "react-icons/fa";

const Home = () => {
  return (
    <>
    <div>
      <Header/>
    {/* Hero_banner */}
<section className="Hero_banner">
  <div className="overlay">
    <h1>WELCOME TO FOODIE RESTAURANT</h1>
    <button className="order-btn">Order Here</button>
  </div>
</section>


      {/* Categories Section */}
      <section className="categories">
        <h2>Popular Categories</h2>
        <div className="category-grid">
          <div className="category-card"><FaPizzaSlice size={24} /> Pizza</div>
          <div className="category-card"><FaHamburger size={24} /> Burgers</div>
          <div className="category-card"><FaLeaf size={24} /> Salads</div>
          <div className="category-card"><FaCocktail size={24} /> Drinks</div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured">
        <h2><FaFire color="#ff5722" size={24} /> Featured Meals</h2>
        <div className="meal-grid">
          <div className="meal-card">
            <img src="public/pizza.avif" alt="Pizza" />
            <h3>Cheese Pizza</h3>
            <p>$12</p>
          </div>
          <div className="meal-card">
            <img src="public/burger.jpeg" alt="Burger" />
            <h3>Beef Burger</h3>
            <p>$10</p>
          </div>
          <div className="meal-card">
            <img src="public/salad.avif" alt="Salad" />
            <h3>Healthy Salad</h3>
            <p>$8</p>
          </div>
        </div>
        
      </section>
    </div>
        <Footer/>
        </>
  )
}

export default Home
