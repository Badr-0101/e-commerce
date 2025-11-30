import type { Path ,FieldValues, UseFormRegister} from "react-hook-form"


type TinputProps <TfieldValue extends FieldValues> = {
  label: string,
  name: Path<TfieldValue>,
  type?: string,
  register:UseFormRegister<TfieldValue>,
  error: string,
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void,
  emailStatus?: string,
  formText?: string,
  success?:string
 
}
   
function Input<TfieldValue extends FieldValues>({
  label,
  name,
  type = "text",
  register,
  error,
  onBlur,
  formText,
  success}: TinputProps<TfieldValue>) {
  
    const onBlurHandler = (e: React.FocusEvent<HTMLInputElement>) => {
      if (onBlur) {
        onBlur(e)
       register(name).onBlur(e)
      } else {
         register(name).onBlur(e)
    }
  }
    return (
     <label className="flex flex-col text-gray-700 font-medium">
          {label}
          <input
            type={type}
          {...register(name)}
          onBlur={onBlurHandler}
            className={`mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 
              ${error? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-blue-500 "} `}
          />
          {error && (
            <span className="text-red-500 text-sm mt-1">{error}</span>
        )}
        {formText && (<span className="text-orange-500 text-sm mt-1">{formText}</span>)}
        {success &&(<span className="text-green-500 text-sm mt-1">{success}</span>)}
        </label>
    )
  }
  
  export default Input
  