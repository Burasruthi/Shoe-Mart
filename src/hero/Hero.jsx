import React from 'react'
import './hero.css'
import Product from '../product/Product'
const Hero = ({filterData}) => {
  return (
    <div className='hero'>
        <img src='https://s3-alpha.figma.com/hub/file/5848360838/8245fdd2-97c5-41ee-865e-523aaf0948aa-cover.png' alt='img'/>
        <Product filterData={filterData}/>
    </div>
  )
}

export default Hero