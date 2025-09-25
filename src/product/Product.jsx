
import Hero from '../hero/Hero'
import './product.css'


const Product = ({filterData}) => {
    console.log(filterData)
    if(!filterData || filterData.length===0) {
       return <h4 style={{textAlign:"center"}}>no product found</h4>
    }
  return (
    <div className='product-cards'>

        {filterData.map((item)=>(
            <div className='card'>
                <img src={item.img} alt="img" />
                 {item.isHot === "true" ? <p>HOT</p> : ""}   
                <div className='card-details'>
                    <h4>{item.title}</h4>
                    <div className='card-price-details'>
                        <h5>${item.newPrice}</h5>
                        <del>{item.prevPrice}</del>
                        <span style={{color:"red", fontSize:"15px", fontWeight:"500"}}>{item.percent}</span>
                    </div>
                    <div className='btn'>
                        <button>Add To Cart</button>
                    </div>
                </div>
            </div>
        ))}

    </div>
  )
}

export default Product