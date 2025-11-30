import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { PaymentSchema } from "@validations/PaymentSchema";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CloseButtonICon from "@assets/closeButtonIcon.svg?react"
import LoadingSpinner from "@assets/loadingSpinner.svg?react"
import { toast } from "sonner";
import  Buy  from "@assets/buy.svg?react";

type TpaymentProps = {
    open: boolean,
    onCancel: () => void,
    onConfirm: () => void,
    loading: boolean,
    error?:string |null
    
}
const PaymentForm = ({open,onCancel,onConfirm,loading,error}:TpaymentProps) => {
    const navigate = useNavigate()
    type TPaymentSchema = z.infer<typeof PaymentSchema>;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<TPaymentSchema>({
        resolver: zodResolver(PaymentSchema),
        mode: "onBlur", 
    });

    const submitForm: SubmitHandler<TPaymentSchema> = async (data) => {
      
    };
    if (!open) {
        return
    }
    return (
    <div className={"fixed inset-0 w-screen h-screen flex justify-center items-center bg-black/50"}>
        <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow">
        <div className={"flex items-center justify-between mb-5"}>       
            <h1 className="text-xl font-semibold ">Payment Details</h1>
            <CloseButtonICon onClick={onCancel} />
        </div> 

        <form onSubmit={handleSubmit(submitForm)} className="flex flex-col gap-4">

        
        <label className="flex flex-col">
            Card Number
            <input
                type="text"
                {...register("cardNumber")}
                className="border p-2 rounded"
                
            />
            {errors.cardNumber && (
                <span className="text-red-500 text-sm">{errors.cardNumber.message}</span>
            )}
        </label>

    
        <label className="flex flex-col">
            Card Holder
            <input
                type="text"
                {...register("cardHolder")}
                className="border p-2 rounded"
            
            />
            {errors.cardHolder && (
                <span className="text-red-500 text-sm">{errors.cardHolder.message}</span>
            )}
        </label>

            
        <label className="flex flex-col">
            CCV
            <input
            type="text"
            {...register("ccv")}
            className="border p-2 rounded"
            
        />
        {errors.ccv && (
            <span className="text-red-500 text-sm">{errors.ccv.message}</span>
        )}
        </label>
         {!loading && error && <p className="text-red-400">{error}</p> }
        <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded mt-4 hover:bg-blue-700"
            onClick={() => {
                            return (
                                navigate("/"),
                                onConfirm(),
                                toast("Purchase completed successfully",
                                    {
                        
                                        duration: 5000,
                                        icon: <Buy className={"w-6 text-white"} />,
                                        style: {
                                            background: "black",
                                            color: "white"
                                        }
                        
                    
                                    }))
                        }}
                        >      

        
       {loading ? <LoadingSpinner/>:" pay now"}
        </button>

    </form>
        </div>
    </div>
);
};

export default PaymentForm;
