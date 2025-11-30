import { useState } from 'react'
import {clearCartAfterPlaceOrder} from "@store/cart/cartSlice"
import {actPlacOrder} from "@store/order/orderSlice"
import { useAppDispatch } from '@store/typedHook'
import type { Tproduct } from '@customTypes/products.Types'
import PaymentForm from '@components/form/PaymentForm'
type CartSubtotalPriceProps = { products: Tproduct[],userAccessToken:string|null }

function CartSubtotalPrice({ products, userAccessToken }: CartSubtotalPriceProps) {
  
  const [open, setOpen] = useState<boolean>(false)
  const [loading, setLoading] = useState(false);
  const [error,setError] = useState<string |null>(null)

  const dispatch = useAppDispatch()
  const TotalPrice = products.reduce((acc, el) => {
    const price = el.price;
    const quantity = el.quantity;
    if (typeof quantity === "number") {
      return acc + price * quantity
    } else {
      return acc
    }
  }, 0)
  const onConfirm = () => {
    setLoading(true)
    setOpen(!open)
    dispatch(actPlacOrder(TotalPrice))
      .unwrap()
      .then(() => {
        dispatch(clearCartAfterPlaceOrder())
        setLoading(false)
      })
      .catch((error) => { setError(error) })
      .finally(() => setLoading(false))
    
  }
  const onCancel = () => {
    setOpen(!open)
  }
  const placOrderHandler = () => {
    setOpen(!open)
  }
  return (
    <div className='flex justify-between items-center ' >
      <div>
        <span>Subtotal:</span>
        <span>{TotalPrice} EGP</span>
        </div>
      {userAccessToken && (
        <div>
          
            <span>
            <button
              className='bg-blue-400 text-white rounded-md cursor-pointer font-bold p-1.5'
              onClick={placOrderHandler}
            >
            
                Place Order
            </button>
          </span>
          <PaymentForm open={open} onCancel={onCancel} onConfirm={()=>onConfirm ()}  error= {error} loading={loading} />
        </div>
    )  }
    </div>
  )
}

export default CartSubtotalPrice
