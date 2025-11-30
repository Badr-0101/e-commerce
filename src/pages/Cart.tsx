
import Heading from '@components/common/Heading'
import CartSubtotalPrice from "@components/ecommerce/CartSubtotalPrice"
import CartList from '@components/ecommerce/CartList'
import { Loading } from '@components/feedback/loading'
import useCart from '@hooks/useCart'
import LottiHandler from '@components/feedback/lottiHandler/lottiHandler'
function Cart() {
  const {loading,error,products,changeQuantityHandler,removeHandler,userAccessToken,placeOrderStatus} = useCart()

 
  return (
  <>
    <Heading title="Cart" />
    <Loading status={loading} error={error} type="Cart">
      {products.length  ? (
        <>
          <CartList
            products={products}
            changeQuantityHandler={changeQuantityHandler}
            removeHandler={removeHandler}
          />
          <CartSubtotalPrice
            products={products}
            userAccessToken={userAccessToken}
          />
        </>
      ) : placeOrderStatus === "succeeded" ? (
        <LottiHandler
          type="addToCartSuccess"
          message="Your order has been placed successfully"
        />
      ) : (
        <LottiHandler type="empty" message="your cart is empty" />
      )}
    </Loading>
  </>
);

}

export default Cart
