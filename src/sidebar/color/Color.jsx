import React from 'react'
import './color.css'
const Color = ({handleColor}) => {
  return (
    <div className='color'>
        <h3>Color</h3>
        <div className='color-details'>
            <span style={{color:"red", backgroundColor:"red"}} onClick={()=>handleColor("red")}>e</span>
            <span style={{color:"blue", backgroundColor:"blue"}} onClick={()=>handleColor("blue")}>e</span>
            <span style={{color:"green", backgroundColor:"green"}} onClick={()=>handleColor("green")}>e</span>
            <span style={{color:"yellow", backgroundColor:"yellow"}} onClick={()=>handleColor("yellow")}>e</span>
            <span style={{color:"black", backgroundColor:"black"}} onClick={()=>handleColor("black")}>e</span>
            <span style={{color:"white", backgroundColor:"white"}} onClick={()=>handleColor("white")}>e</span>
            <span style={{color:"pink", backgroundColor:"pink"}} onClick={()=>handleColor("pink")}>e</span>
        </div>
    </div>
  )
}

export default Color