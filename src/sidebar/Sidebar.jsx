import React from 'react'
import Brand from './brand/Brand'
import Price from './price/Price'
import Color from './color/Color'
import Deals from './deals/Deals'

const Sidebar = ({handleBrand, handlePrice, handleColor, clickedBrand, handleDeals, clickedDeals}) => {
  return (
    <div className='sidebar'>
        <Deals  handleDeals={handleDeals}clickedDeals={clickedDeals}/>
        <Price handlePrice={handlePrice}/>
        <Color handleColor={handleColor}/>
        <Brand  handleBrand={handleBrand} clickedBrand={clickedBrand}/>
    </div>
  )
}

export default Sidebar