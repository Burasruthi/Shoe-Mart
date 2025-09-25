import React from 'react'
import './deals.css'
import data from '../../data'

const Deals = ({handleDeals,clickedDeals}) => {
    const nikeHotCount = data.filter((item)=>item.company === "Nike" && item.isHot === "true").length
    const adidasHotCount = data.filter((item)=>item.company === "Adidas" && item.isHot === "true").length
    const pumaHotCount = data.filter((item)=>item.company === "Puma" && item.isHot === "true").length
    const vansHotCount = data.filter((item)=>item.company === "Vans" && item.isHot === "true").length
    const reebokHotCount = data.filter((item)=>item.company === "Reebok" && item.isHot === "true").length
    
  return (
     <div className='deals'>
            <h3>Deals</h3>
            <div className='deals-details' onClick={()=>handleDeals("Nike")} style={{color:  clickedDeals === "Nike" ? "blue":"black"}}>
                <span>Nike</span>
                <p>{nikeHotCount}</p>
            </div>
            <div className='deals-details' onClick={()=>handleDeals("Adidas")} style={{color:  clickedDeals === "Adidas" ? "blue":"black"}}>
                <span>Adidas</span>
                <p>{adidasHotCount}</p>
            </div>
             <div className='deals-details'onClick={()=>handleDeals("Puma")} style={{color:  clickedDeals === "Puma" ? "blue":"black"}}>
                <span>Puma</span>
                <p>{pumaHotCount}</p>
            </div>
             <div className='deals-details'onClick={()=>handleDeals("Vans")} style={{color:  clickedDeals === "Vans" ?"blue":"black"}}>
                <span>Vans</span>
                <p>{vansHotCount}</p>
            </div>
             <div className='deals-details'onClick={()=>handleDeals("Reebok")} style={{color:  clickedDeals === "Reebok" ? "blue":"black"}}>
                <span>Reebok</span>
                <p>{reebokHotCount}</p>
            </div>

    </div>
  )
}

export default Deals