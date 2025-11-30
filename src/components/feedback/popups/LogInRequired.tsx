// components/LoginRequiredModal.tsx

//import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

type Tprops = {
  isOpen: boolean,
  closePop:()=>void
}

export default function LoginRequiredModal({isOpen ,closePop}:Tprops) {
  const navigate = useNavigate();



  if (!isOpen) {
    return
  }
  return (
    <>
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
    
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={closePop}
      />

      
      <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <h2 id="login-required-title" className="mb-2 text-lg font-semibold">
          Please login
        </h2>

        <p className="mb-4 text-sm text-gray-600">{" Log is Required"}</p>

        <div className="flex gap-3">
          <button
            onClick={() => {
              closePop();
              navigate("/logIn");
            }}
            className="flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition hover:shadow"
          >
            Go to Login
          </button>

          <button
            onClick={()=>{closePop()}}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:brightness-90"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
  
  </>
          )
}
