
import CartItemes from './CartItemes'
import type { Tproduct } from '@customTypes/products.Types'

type cartListProps = {
  products: Tproduct[];
  changeQuantityHandler: (id: number, quantity: number) => void;
  removeHandler: (id: number) => void;
}

function CartList({ products,changeQuantityHandler , removeHandler }: cartListProps) {
 
  return (
    products.map((el) => (<CartItemes key={el.id} {...el} changeQuantityHandler={changeQuantityHandler} removeHandler={ removeHandler} />))
  )
}

export default CartList
