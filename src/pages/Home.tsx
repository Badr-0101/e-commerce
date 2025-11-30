import { useEffect } from "react"
import GridList from "@components/common/gridList/GridList";
import Heading from "@components/common/Heading"
import {actGetTrendItems} from "@store/trendItems/trendItemsSlice"
import { useAppDispatch, useAppSelector } from "@store/typedHook"
import Product from "@components/ecommerce/Product";


function Home() {

  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.trendItemsSlice)
  const { accessToken } = useAppSelector((state) => state.auth)
  const { itemId } = useAppSelector((state) => state.wishlist)
  const cartITems = useAppSelector((state)=>state.cart.item)
  const trendItem = items.map((el) => ({
    ...el,
    isAuthenticated: accessToken ? true : false,
    isLiked: Array.isArray(itemId) ? itemId.includes(el.id) : false,
    quantity: cartITems[el.id] ?? 0,
    
  }))

  useEffect(() => {
    dispatch(actGetTrendItems())
  },[dispatch])
  return (
    <>
      <Heading title="Trend Items" />
      <GridList records={trendItem} recordsItem={(records) => <Product key={records.id} {...records} />}>

      </GridList>
    </>
  )
}

export default Home
