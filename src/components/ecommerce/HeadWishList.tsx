import Wishlist from "@assets/wishlist.svg?react"

import { useAppSelector } from "@store/typedHook"
import { useNavigate } from "react-router-dom"

function HeaderWishlist() {

  const navigate = useNavigate()
  const totalQuantits = useAppSelector((state)=>state.wishlist.itemId)

  return ( 
    
    <div className={'relative cursor-pointer flex'}>

      <Wishlist className={"w-7 "} onClick={()=>navigate("/wishList")}/>
      <div className={"absolute -top-3.5 left-2 w-5 h-5 flex justify-center items-center rounded-full bg-blue-400"}>{ totalQuantits.length}</div>
      <h3>Wishlist</h3>
    </div>
  );
};

export default HeaderWishlist;