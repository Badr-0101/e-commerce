import { useCallback, useEffect } from 'react'
import { useAppSelector } from '@store/typedHook'
import { actGetProductByItem, changeQuantity, removeItemFromCart, cartCleanUP } from '@store/cart/cartSlice'
import {resetloadingStatus} from "@store/order/orderSlice"
import { useAppDispatch } from '@store/typedHook'

function useCart() {
    const { item, itemFullInfo, loading, error } = useAppSelector((state) => state.cart)
    const userAccessToken = useAppSelector((state) => state.auth.accessToken)
    const placeOrderStatus  = useAppSelector((state)=>state.orderSlice.loading)
    const dispatch = useAppDispatch();

   
    const products =  itemFullInfo.map((el) => ({
            ...el,
            quantity: item[el.id],
        }))
    const changeQuantityHandler = useCallback((id: number, quantity: number) => {
        dispatch(changeQuantity({ id, quantity }))
    }, [dispatch])

    const removeHandler = useCallback((id: number) => {
   
        dispatch(removeItemFromCart(id))
    }, [dispatch])

     useEffect(() => {
        const promis = dispatch(actGetProductByItem())
        return () => {
            promis.abort()
            dispatch(cartCleanUP());
            dispatch(resetloadingStatus())
        }
    }, [dispatch])
    
  
    return ({loading,error,products,changeQuantityHandler,removeHandler,userAccessToken,placeOrderStatus})
}

export default useCart
