function OrdersSkeleton() {
  return (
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
          {Array.from({ length: 5 }).map((_, i) => (
            <tr key={i} className="border-b">
              <td className="py-3 px-4">
                <div className="h-4 w-24 bg-gray-200 animate-pulse rounded"></div>
              </td>

              <td className="py-3 px-4">
                <div className="h-4 w-40 bg-gray-200 animate-pulse rounded"></div>
              </td>

              <td className="py-3 px-4">
                <div className="h-4 w-20 bg-gray-200 animate-pulse rounded"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default OrdersSkeleton
