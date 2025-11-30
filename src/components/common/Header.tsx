import { useEffect } from 'react'
import HeaderCounter from './HeaderCounter'
import Cart from "@assets/cart.svg?react"
import Wishlist from "@assets/wishlist.svg?react"
import { getCarTotalquntits } from "@store/cart/cartSlice"
import { useAppSelector ,useAppDispatch } from "@store/typedHook"
import { displayWishListItems } from "@store/wishList/wishList"

export default function Header() {
    const  {accessToken} = useAppSelector((state)=>state.auth)
  const dispatch = useAppDispatch();
  
  useEffect(() => {
    if (accessToken) {
      dispatch(displayWishListItems("ProductIds"))
    }
   
  }, [dispatch,accessToken])
  
  const cartItemTotalQuantits = useAppSelector(getCarTotalquntits)
  const wishListItemTotalQuantits = useAppSelector((state)=>state.wishlist.itemId.length)
  return (
      <div className="flex justify-between items-center p-4 bg-white shadow-sm border-b border-gray-200">
      <h1 className="font-bold text-xl">
        my <span className="bg-blue-400 text-white py-1.5 px-2 rounded-md">Ecom</span>
      </h1>

      <div className="flex items-center gap-4">
        <HeaderCounter svgIcon={<Cart />} title='cart' to={"cart"} totalQuantits={cartItemTotalQuantits} />
        <HeaderCounter svgIcon={<Wishlist />} title='wishlist' to={"wishList"} totalQuantits={wishListItemTotalQuantits} />
      </div>
    </div>
  )
}
