import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@store/typedHook'
import {logOut} from "@store/auth/authSlice"
import { useState } from 'react';
function NavBar() {
  const dispatch = useAppDispatch();
    const [isOpen, setIsOpen] = useState<boolean>(false);
  const  {accessToken,user} = useAppSelector((state)=>state.auth)
  return (
    <div>
        <nav>
              <ul className={'bg-black text-white flex  justify-between p-2 mt-2'}>
                <li>
                    <ul className={"flex gap-2"}>
                        <Link to=""><li className={`active? text-red-500:""`}>Home</li></Link>
              <Link to="categories"><li>Catogries</li></Link>
              <Link to ="aboutus"><li>About</li></Link>
                        
                    </ul>
                  </li>
          <li>
            <>
              {!accessToken ?(
                <ul className={"flex gap-2"}>
                    <Link to="login"><li>Log in</li></Link>
                    <Link to="register"><li>Register</li></Link>
              </ul>)
                : (<div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="px-4 py-2 bg-gray-800 rounded hover:bg-gray-700"
              >
                Welcome {user?.firstName} {user?.lastName}
              </button>
              {isOpen && (
                <ul className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-lg z-50">
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    <Link to="/profile">Account</Link>
                  </li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    <Link to="profile/orders">Orders</Link>
                  </li>
                  <li
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        
                    onClick={() => {
                     dispatch(logOut())
                    }}
                  >
                    <Link to="/">Logout</Link>
                  </li>
                </ul>
              )}
            </div>
)
                }
               
            </>
            </li>
           

            </ul>
        </nav>
    </div>
  )
}

export default NavBar
