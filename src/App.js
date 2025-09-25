import { useState } from 'react';
import './App.css';
import Navbar from './navbar/Navbar';
import Product from './product/Product';
import data from './data';
import Sidebar from './sidebar/Sidebar';
import Hero from './hero/Hero';
import Footer from './sidebar/footer/Footer';

function App() {

  const [search, setSearch]=useState("")
  const [clickedBrand, setClickedBrand]=useState(null)
  const [clickedPrice, setClickedPrice]=useState(null)
  const [clickedColor, setClickedColor] = useState(null)
  const [clickedDeals, setClickedDeals] = useState(null)

  function handleChange(e){
    setSearch(e.target.value)
  }
  function handleBrand(value){
    setClickedBrand(value)
  }
  function handlePrice(value){
    setClickedPrice(value)
  }
  function handleColor(value){
    setClickedColor(value)
  }
  function handleDeals(value){
    setClickedDeals(value)
  }

  const filterData=()=>{
   return data.filter(({company,priceRange, color, isHot, title})=>{
      const searchFilter= search ? title.toLowerCase().includes(search.toLowerCase()):true
      const brandFilter = clickedBrand ? company === clickedBrand : true
      const priceFilter = clickedPrice ? priceRange === clickedPrice : true
      const colorFilter = clickedColor ? color === clickedColor :true
      const dealsFilter = clickedDeals ? company === clickedDeals && isHot === "true" :true
      return searchFilter && brandFilter && priceFilter && colorFilter && dealsFilter;
   })
   
  }
  return (
   <>
      <Navbar handleChange={handleChange}/>
      <div className='section'>
          <Sidebar handleBrand={handleBrand}
           handlePrice={handlePrice} 
           handleColor={handleColor}
           clickedBrand={clickedBrand}
           handleDeals={handleDeals}
           clickedDeals={clickedDeals}/>
          <Hero filterData={filterData()}/>
      </div>
      <Footer/>
     
   </>
  );
}

export default App;
