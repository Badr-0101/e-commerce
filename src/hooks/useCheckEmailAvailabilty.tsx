import { useState } from "react";
import axios from "axios";


function useCheckEmailAvailabilty() {
    type TStatus = "idle" | "checking" | "available" | "notAvailable" | "failed";

    const [emailStatus, setEmailStatus] = useState<TStatus>("idle")
    const [enterdEmail, setEnterEmail] = useState<null | string>(null)

    const checkEmailIsAvailable = async (email: string) => {
        
        setEmailStatus("checking")
        
        setEnterEmail(email)

        try {
            
            const response = await axios.get(`/users?email=${email}`)
            
            if (response.data.length === 0) {
            
                setEmailStatus("available")

            } else {
                  setEmailStatus("notAvailable")

            }
        } catch (error) {
           
            setEmailStatus("failed")
        }
    }
    const resetCheckEmailIsAvailable=() => {
        setEmailStatus("idle")
        setEnterEmail(null)
    }
  return (
{emailStatus,enterdEmail,checkEmailIsAvailable,resetCheckEmailIsAvailable}
  )
}

export default useCheckEmailAvailabilty
