import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from "@store/typedHook"
import  { actGetProduct } from "@store/products/productSlice"
import { productCleanUp } from '@store/products/productSlice'


function useProducts() {
  const params = useParams()
  const paramsPerfix = params.prefix
  const dispatch = useAppDispatch()
  const { records, loading, error } = useAppSelector((state) => state.ProductsSlice)
  const cartITems = useAppSelector((state) => state.cart.item)
  const wishListItem = useAppSelector((state) => state.wishlist.itemId)
  const useAccessToken = useAppSelector((state) => state.auth.accessToken)

 
  
    const productsFullInfo = Array.isArray(records)
        ? records.map((el) => {
         
          return {
          ...el,
          quantity: cartITems[el.id] ?? 0,
          isLiked: Array.isArray(wishListItem) ? wishListItem.includes(el.id) : false,
          isAuthenticated: Boolean(useAccessToken),
          };
        })
  
        : [];
    
  useEffect(() => {
      
      const promis = dispatch(actGetProduct(params.prefix as string))
      return () => {
        dispatch(productCleanUp());
        return promis.abort()
      };
    }, [dispatch, params])
    return ({ loading, error, productsFullInfo, paramsPerfix })
  }

export default useProducts
