
import Input from '@validations/Input'
import useRegister from '@hooks/useRegister'
import LoadingSpinner from "@assets/loadingSpinner.svg?react"
function Register() {
  const {
            register,
            handleSubmit,
            formErors,
            emailStatus,
            SubmitForm,
            emailHandler,
            authState,
    } = useRegister()
  
  
  return (
  
     <>
      <form
        onSubmit={handleSubmit(SubmitForm)}
        className="w-[90%] max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl space-y-5"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">Sign Up</h2>

        
        <Input
          label='First Name'
          name='firstName'
          error={formErors.firstName?.message as string}
          register={register} />

       
        <Input
          label='Last Name'
          name='lastName'
          error={formErors.lastName?.message as string}
          register={register} />

     
        <Input
          label='email'
          name='email'
          onBlur={emailHandler}
          error={formErors.email?.message
            ?formErors.email?.message
            :emailStatus === "notAvailable"
              ? "this email is already use"
              : emailStatus === "failed"
              ? "Error from the server."
              :""  }
     
          register={register}
          emailStatus={emailStatus}
          formText={emailStatus === "checking" ? "we are checking the available of email address pleas wait" : ""}
          success = {emailStatus === "available"? "this email is available to use  ":""}        
        />


        <Input
          type='password'
          label='password'
          name='password'
          error={formErors.password?.message as string}
          register={register} />
    
        <Input
          type='password'
          label='Confirm Password'
          name='confirmPassword'
          error={formErors.confirmPassword?.message as string} register={register} />


        <button
          type="submit"
          className={`w-full ${emailStatus === "checking"  || authState.error ? "opacity-60 cursor-not-allowed" : ""} bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-200`}
          disabled={emailStatus === "checking" || authState.error ? true : false}
        >
          {
            
            authState.loading === "loading"
              ? <div className="flex justify-center items-center ">
          <LoadingSpinner/>
            <span >Loading...</span>
              </div>
              : "Submit"
            }
         
        </button>
          {authState.error && <span className="text-red-500 ">{authState.error}</span>}
      </form>
    </>
  )
}

export default Register
