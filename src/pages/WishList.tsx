import Heading from '@components/common/Heading'
import Product from '@components/ecommerce/Product'
import { Loading } from "@components/feedback/loading"
import GridList from "@components/common/gridList/GridList"
import useWishList from '@hooks/useWishList'
import LottiHandler from '@components/feedback/lottiHandler/lottiHandler'
function WishList() {
  const {loading,error,wishListItems} = useWishList()  
  return (
    
    <>
      <Loading status={loading} error={error} type='product' >
        {wishListItems.length > 0 ? (
                <>
                  <Heading title='your WishList'></Heading>
                  <GridList records={wishListItems} recordsItem={(record) => <Product key={record.id} {...record}></Product>} />
                </>)
          : (<>
            <LottiHandler type="empty" message="your wishList is empty" />
          </>)}

        </Loading>
    </>
  )
}

export default WishList
