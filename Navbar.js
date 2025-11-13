import React, { useState } from 'react'
import './Navbar.css'
import { NavLink } from 'react-router-dom'
import Reuse from './Reuse'
import Search from './Search'
function Navbar() {
  localStorage.setItem("user_id",0)
  let[id,setID]=useState(localStorage.getItem("user_id"))
  return (
    <div className='navbar'>
        <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg"/>
        <Search/>
        <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/blogs">Blogs</NavLink></li>
            <li><NavLink to="/faqs">Faqs</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li><NavLink to="/cart">Cart</NavLink></li>
            <li><NavLink to="/location">Add location</NavLink></li>
            {
              (id==0 || id==undefined || id==null)?(
                (
                  <Reuse/>
                )
              ):(<li>Logout</li>)
            }
            
            
        </ul>

    </div>
  )
}

export default Navbar