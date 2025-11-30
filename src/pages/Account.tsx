
import { useAppSelector } from "@store/typedHook"
function Acount() {
  const account = useAppSelector((state)=>state.auth.user)
  return (
    <div>
      Acount Info
      <ul>
        <li>firstName : { account?.firstName}</li>
        <li>lastName : {account?.lastName }</li>
        <li>Email:{ account?.email }</li>
       
      </ul>
    </div>
  )
}

export default Acount
