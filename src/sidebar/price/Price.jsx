
import './price.css'

const Price = ({handlePrice}) => {
  return (
    <div className='price'>
        <h3>Price</h3>
        <div className='price-details'>
            <input type='radio' id='price' name='price' onClick={()=>handlePrice("$50-$100")}/>
            <label htmlFor='price'>$50 - $100</label>
        </div>
        <div className='price-details'>
            <input type='radio' id='price1' name='price'  onClick={()=>handlePrice("$100-$150")}/>
            <label htmlFor='price1'>$100 - $150</label>
        </div>
        <div className='price-details'>
            <input type='radio' id='price2' name='price'  onClick={()=>handlePrice("$150-$200")}/>
            <label htmlFor='price2'>$ 150 - $200</label>
        </div>
        <div className='price-details'>
            <input type='radio' id='price3' name='price'  onClick={()=>handlePrice("$200-$250")}/>
            <label htmlFor='price3'>$200 - $250</label>
        </div>
    </div>
  )
}

export default Price