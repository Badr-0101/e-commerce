import Input from '@validations/Input'
import useLogin from "@hooks/useLogin"
import LoadingSpinner from "@assets/loadingSpinner.svg?react"


function SignInForm() {
const {loading,error,handleSubmit,SubmitForm,register,formErors} = useLogin()
  
  return (

    <form onSubmit={handleSubmit(SubmitForm)} className="w-[90%] max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl space-y-5">
      <Input label='email' name='email' type='email' register={register} error={formErors.email?.message as string} />
      <Input label='password' name='password' type='password' register={register} error={formErors.password?.message as string} />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-200"
      >
        {
            
           loading === "loading"
              ? <div className="flex justify-center items-center ">
          <LoadingSpinner/>
            <span >Loading...</span>
              </div>
              : "sbumit"
        }
       
      </button>
       {error && <span className="text-red-500 ">{error}</span>}
    </form>
  )
}

export default SignInForm
