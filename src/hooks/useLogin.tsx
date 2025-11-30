import { useEffect } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { signInSchema } from '@validations/SignInSchema'
import { actAuthLogin } from "@store/auth/authSlice"
import { useAppDispatch, useAppSelector } from "@store/typedHook"
import {resetUi} from "@store/auth/authSlice"
import { useNavigate } from "react-router-dom"


export default function useLogin() {
  
  const dispatch = useAppDispatch();
  const {loading,error} = useAppSelector((state)=>state.auth)
  const navigate = useNavigate();

  type TinputForm = z.infer<typeof signInSchema>

  const { register, handleSubmit, formState: { errors:formErors } } = useForm<TinputForm>({
      resolver: zodResolver(signInSchema),
  })

  const SubmitForm: SubmitHandler<TinputForm> =  async (data) => {
    dispatch(actAuthLogin(data)).unwrap().then(()=>navigate("/"))
  }
    useEffect(() => {
    return () => {
      dispatch(resetUi())
    }
  },[dispatch])
  return (
    {
      loading,
      error,
      formErors,
      register,
      handleSubmit,
      SubmitForm,

   }
  )
}
