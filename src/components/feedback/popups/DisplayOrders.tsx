import type { Tproduct } from "@customTypes/products.Types";
import CloseButtonICon from "@assets/closeButtonIcon.svg?react"

type popupProps = {
    isOpen: boolean,
    handleOpenPopup: () => void;    
    itemData?: Tproduct[]
}
function DisplayOrdersPopup({isOpen,handleOpenPopup,itemData}:popupProps) {

    if (!isOpen) {
        return null
    }
   
    return (
     <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center p-4">
  <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl animate-scaleIn">

    <div className="flex justify-between items-center mb-4 border-b pb-2">
      <h1 className="font-bold text-xl text-gray-800">Product Details</h1>
      <button onClick={handleOpenPopup} className="text-gray-500 hover:text-gray-700 transition">
        <CloseButtonICon className="cursor-pointer w-6 h-6" />
      </button>
    </div>

 
    <div className="flex flex-col gap-4 max-h-80 overflow-y-auto pr-2">
      {itemData?.map((item, idx) => (
        <div 
          key={idx} 
          className="flex items-start gap-4 bg-gray-50 p-3 rounded-lg shadow-sm"
        >
          <img className="w-28 h-28 object-contain rounded-md bg-white" src={item.img} alt={item.title ?? 'product'} />
          
          <div className="flex flex-col">
            <p className="font-semibold text-gray-800">Title: {item.title}</p>
            <p className="text-green-700 font-bold mt-1">Price: ${item.price}</p>
          </div>
        </div>
      ))}
    </div>

  </div>
</div>

      
       
    )
}

export default DisplayOrdersPopup
