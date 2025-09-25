
import './brand.css'
import data from '../../data'
const Brand = ({handleBrand, clickedBrand}) => {
    const nikeCount=data.filter((item)=> item.company === "Nike").length
    const adidasCount=data.filter((item)=> item.company === "Adidas").length
    const pumaCount=data.filter((item)=> item.company === "Puma").length
    const vansCount=data.filter((item)=> item.company === "Vans").length
    const reebokCount=data.filter((item)=> item.company === "Reebok").length

  return (
    <div className='brand'>
            <h3>Brand</h3>
            <div className='brand-details' onClick={()=>handleBrand("Nike")} style={{color: clickedBrand === "Nike" ? "blue": "black"}}>
                <span>Nike</span>
                <p>{nikeCount}</p>
            </div>
            <div className='brand-details' onClick={()=>handleBrand("Adidas")} style={{color: clickedBrand === "Adidas" ? "blue": "black"}}>
                <span>Adidas</span>
                <p>{adidasCount}</p>
            </div>
            <div className='brand-details' onClick={()=>handleBrand("Puma")} style={{color: clickedBrand === "Puma" ? "blue": "black"}}>
                <span>Puma</span>
                <p>{pumaCount}</p>
            </div>
            <div className='brand-details' onClick={()=>handleBrand("Vans")} style={{color: clickedBrand === "Vans" ? "blue": "black"}}>
                <span>vans</span>
                <p>{vansCount}</p>
            </div>
            <div className='brand-details' onClick={()=>handleBrand("Reebok")} style={{color: clickedBrand === "Reebok" ? "blue": "black"}}>
                <span>Reebok</span>
                <p>{reebokCount}</p>
            </div>
         
         
    </div>
  )
}

export default Brand