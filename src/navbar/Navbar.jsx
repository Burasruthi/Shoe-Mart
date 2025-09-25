import React from 'react'
import './navbar.css'

const Navbar = ({handleChange}) => {
  return (
    <div className='navbar'>
      <div className='nav-left'>
        <img src='https://cdn.imgbin.com/16/3/18/imgbin-online-shopping-shopping-cart-logo-e-commerce-market-ZB0j7BGkzwjLHhMxSKi37nGKD.jpg' alt='img'/>
        <h3>Style</h3>
      </div>
      <input type='text' placeholder='search here' onChange={handleChange}/>
    </div>
  )
}

export default Navbar