import{ memo } from 'react'
import type { Tproduct } from '@customTypes/products.Types'
import ProductInfo from './ProductInfo'
type cartItemsProps =
          Tproduct &
          {
            changeQuantityHandler: (id: number, quantity: number) => void;
            removeHandler: (id: number) => void;
          } 

function CartItemes({ id,title, price, img, quantity, max ,changeQuantityHandler,removeHandler}: cartItemsProps) {
  
 
 
  const changeQuantity = (event: React.ChangeEvent<HTMLSelectElement>)=>{
    const quantity = + event.target.value;

    changeQuantityHandler(id,quantity)
  }
  
    const renderoptions = Array(max).fill(0).map((_, indx) => {
    const quantity = ++indx
    
    return (<option key={quantity} value={quantity}  >{ quantity}</option>)
  })
    
    return (
  <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-4 mb-4 border-b border-gray-300">

  <ProductInfo title={title} img={img} price={price} tailwindcss={"flex items-center gap-4"}  >
            <button className="mt-4 px-3 py-1 text-sm text-white bg-red-500 hover:bg-red-600 rounded-md transition" onClick={()=>{removeHandler(id)}}>
              Remove
            </button>
  </ProductInfo>


  <form className="w-fit" >
  <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
    Quantity
  </label>
  <select
    id="quantity"
    name="quantity"
            onChange={changeQuantity}
            value={quantity}
    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm px-3 py-2"
  >
    {renderoptions}
  </select>
</form>

</div>

    )
}
export default memo(CartItemes)
