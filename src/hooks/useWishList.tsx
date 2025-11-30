import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@store/typedHook'
import displayWishListItems from "@store/wishList/act/actDsiplayWishListItem"
import { productCleanUp } from "@store/wishList/wishList"

function useWishList() {
    const { itemFullInfo, loading, error } = useAppSelector((state) => state.wishlist)
    const dispatch = useAppDispatch();

useEffect(() => {
    const promis = dispatch(displayWishListItems("productsFullInfo"))
  return () => {
     promis.abort()
      dispatch(productCleanUp())
       
    } 
    },[dispatch])

    const wishListItems = 
    itemFullInfo.map((el) => ({
      ...el,
      isLiked: true,
      isAuthenticated: true,
    }))
    
  return ({loading,error,wishListItems})
}

export default useWishList
