import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { FaShop } from "react-icons/fa6";
import { FaCartShopping } from "react-icons/fa6";




const Header = () => {
  return (
    <div className='header_banner'>
        <div className='logo'>
                <img src="public/firstimg.png" alt="" />
                Foodie
        </div>
            
<nav>
  <li><Link to="/"><FaHome/>Home</Link></li>
  <li><Link to="/about">About</Link></li>
  <li><Link to="/contact"><IoMdContact/>Contact</Link></li>
  <li><Link to="/cart"><FaCartShopping/>Cart</Link></li>
  <li><Link to="/shop"><FaShop/>Shop</Link></li>
</nav>
            <div>
                <button>Sign in</button>
                <button>Sign up</button>
            </div>
    </div>
  )
}

export default Header
