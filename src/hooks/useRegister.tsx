
import { useNavigate } from "react-router-dom"
import { useForm, type SubmitHandler } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import {resetUi} from "@store/auth/authSlice"
import { signUpSchema } from '@validations/SignUpSchema'
import useCheckEmailAvailabilty from "@hooks/useCheckEmailAvailabilty"
import {actAuthRegister} from "@store/auth/authSlice"
import { useAppDispatch, useAppSelector } from "@store/typedHook"
import { useEffect } from "react"

function useRegister() {
    const navigate = useNavigate()

    const authState = useAppSelector((state) => state.auth)
    const dispatch = useAppDispatch()

    useEffect(() => {
        return () => {
        dispatch(resetUi())
        }
    },[dispatch])

    type TinputForm = z.infer<typeof signUpSchema>

 
    const { register, handleSubmit, formState: { errors:formErors } ,trigger , getFieldState } = useForm<TinputForm>({
    mode:"onBlur",
    resolver: zodResolver(signUpSchema),
    })

    const {checkEmailIsAvailable, emailStatus ,enterdEmail ,resetCheckEmailIsAvailable} = useCheckEmailAvailabilty()
  
    const SubmitForm: SubmitHandler<TinputForm> =  async (data) => {

    const {firstName,lastName,email,password} = data
    
    dispatch(actAuthRegister({firstName,lastName,email,password})).unwrap().then(()=>navigate("/login?message=acount_created"))
    }

    const emailHandler = async (e: React.FocusEvent<HTMLInputElement>) => {

    await trigger("email")
    const value = e.target.value;
    const { isDirty, invalid } = getFieldState("email")

        if (isDirty && invalid && enterdEmail) {
            resetCheckEmailIsAvailable()
    
    }

    if (isDirty && !invalid && enterdEmail !== value) {
        checkEmailIsAvailable(value)
    }
        if (isDirty && invalid && enterdEmail) {
            resetCheckEmailIsAvailable()
        
    }


 
    }
  return (
        {
            register,
            handleSubmit,
            formErors,
            emailStatus,
            SubmitForm,
            emailHandler,
            authState,
            }
    )
}

export default useRegister
