import { useState,memo } from "react";
import Like from "@assets/like.svg?react";
import Likefill from "@assets/like-fill.svg?react"
import  AddToCart  from "@assets/addToCart.svg?react";
import LoginRequiredModal from "@components/feedback/popups/LogInRequired";
import type { Tproduct } from "@customTypes/products.Types";
import { useAppDispatch } from "@store/typedHook";
import { addToCart } from "@store/cart/cartSlice";
import  likeToggle  from "@store/wishList/act/actLikeToggle";
import ProductInfo from "./ProductInfo";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from 'sonner';

const Product = memo(({ id, title, price, img, max, quantity ,isLiked,isAuthenticated }: Tproduct) => {

  const currentRemainingQuantity = max - (quantity ?? 0);
  
  const [loading, setLoading] = useState(false)
  
  const [openPopup, setOpenPopup] = useState<boolean>(false)
  
  const dispatch = useAppDispatch();
  
  const handleClosePop = () => {
    setOpenPopup(!openPopup)
  }

  const handleLikeToggel = () => {
   
    if (isAuthenticated) {

      if (!loading) {
        setLoading(true)
        dispatch(likeToggle(id)).unwrap().then(()=>setLoading(false)).catch(()=>(setLoading(false)))
      } 
      
    } else {
      setOpenPopup(!openPopup)
    }
    
   
  
  }

  return (
    <div className="relative bg-white rounded-xl shadow-md p-4 flex flex-col items-center hover:shadow-lg transition-shadow duration-200 border border-gray-100">
      {<LoginRequiredModal isOpen={ openPopup} closePop = {handleClosePop} />}
      <button className="absolute top-3 right-3 p-1 hover:scale-110 transition" onClick={() => { handleLikeToggel() }}>
        {loading ?
          (<ClipLoader color="red" />) :
          
          (isLiked ?
            (<Likefill className="w-6 h-6 hover:fill-red-500" />) :
            (<Like className="w-6 h-6 hover:fill-red-500" />)
          )
        }
             
          
      </button>
    
     
      <ProductInfo title={title} price={price} img={img}  tailwindcss={"flex flex-col items-center gap-4"}>
      <p className="text-sm text-gray-600 mb-4">
        {currentRemainingQuantity > 0
          ? `You can add ${currentRemainingQuantity} item(s)`
          : "You reached the limit"}
      </p>

      <button
        disabled={currentRemainingQuantity === 0}
        className={`w-full text-center py-2 rounded-md font-medium transition
        ${
          currentRemainingQuantity > 0
            ? "bg-blue-500 text-white hover:bg-blue-600"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        onClick={() => {
          dispatch(addToCart(id));
          toast("Add to cart",
                      {
                        
                        duration: 5000,
                        icon: <AddToCart className={"w-6 text-white"} />,
                        style: {
                          background: "black",
                          color: "white"
                        }
                        
                    
                  })
        }}
      >
        Add to Cart
        </button>
        </ProductInfo>
    </div>
  );
})

export default Product;
