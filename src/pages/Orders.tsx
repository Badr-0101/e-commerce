import { useEffect, useState } from "react"
import { useAppSelector, useAppDispatch } from "@store/typedHook"
import { actGetUserOrders, resetloadingStatus } from "@store/order/orderSlice"
import DisplayOrdersPopup from "@components/feedback/popups/DisplayOrders"
import type { Tproduct } from "@customTypes/products.Types"
import { Loading } from "@components/feedback/loading"

function Orders() {
  const { orders,loading,error } = useAppSelector((state) => state.orderSlice)
  const dispatch = useAppDispatch()

  const [idOfProductForDisplay, setIdOfProductForDisplay] = useState<Tproduct[]>()
  const [isOpen, setIsOpen] = useState(false)

  const handleOpenPopup = () => {
    setIsOpen(!isOpen)
  }

  const handleIdProducts = (productsID: Tproduct[]) => {
    setIdOfProductForDisplay(productsID)
  }

  useEffect(() => {
    const promise = dispatch(actGetUserOrders())
    return () => {
      dispatch(resetloadingStatus())
      promise.abort()
    }
  }, [dispatch])

  return (
    <Loading status={loading} error={error} type="order" >
      <div className="overflow-x-auto rounded-xl shadow-md">
        <table className="min-w-full border-collapse bg-white">
          <thead className="bg-gray-100 text-gray-700 border-b">
            <tr>
              <th className="py-3 px-4 text-left font-semibold">Order Number</th>
              <th className="py-3 px-4 text-left font-semibold">Items</th>
              <th className="py-3 px-4 text-left font-semibold">Total Price</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(orders)
              ? orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4">{order.id}</td>

                    <td className="py-3 px-4">
                      {order.items.length} items{" "}
                      <span
                        className="underline cursor-pointer text-blue-600 hover:text-blue-800"
                        onClick={() => {
                          handleIdProducts(order.items)
                          handleOpenPopup()
                        }}
                      >
                        product details
                      </span>
                    </td>

                    <td className="py-3 px-4 font-medium text-green-700">
                      ${order.subtotal}
                    </td>
                  </tr>
                ))
              : null}
          </tbody>
        </table>
      </div>

      <DisplayOrdersPopup
        isOpen={isOpen}
        handleOpenPopup={handleOpenPopup}
        itemData={idOfProductForDisplay}
      />
    </Loading>
  )
}

export default Orders
