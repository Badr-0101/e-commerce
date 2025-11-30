import Cart from "@assets/cart.svg?react"

import { useAppSelector } from "@store/typedHook"
import { getCarTotalquntits } from "@store/cart/cartSlice"
import { useNavigate } from "react-router-dom"

function HeadCart() {

  const navigate = useNavigate()
  const cartItem = useAppSelector(getCarTotalquntits)

  return ( 
    
    <div className={'relative cursor-pointer'}>

      <Cart className={"w-7 "} onClick={()=>navigate("/cart")}/>
      <div className={"absolute -top-3.5 left-2 w-5 h-5 flex justify-center items-center rounded-full bg-blue-400"}>{ cartItem}</div>
    </div>
  )
}

export default HeadCart
