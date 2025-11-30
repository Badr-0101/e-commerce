import { z } from "zod"


const PaymentSchema = z.object({
    cardNumber: z
                .string()
                    .min(16, { message: "number should not be less than 16" })
                    .max(16, { message: "number shuldn't be more than 16" })
                    .regex(/^[0-9]+$/, { message: "card number must contain only digits" }),
    cardHolder: z
            .string()
                    .min(1, { message: "name of card holder is required" }),
    ccv: z
        .string()
        .min(3, { message: " ccv number shouldn't be less than 3 digits " })
        .max(4, { message: "ccv number shouldn't be more than 4 digits " })
        .regex(/^[0-9]+$/,{message:"ccs number must contain onlu digits"})
})
export {PaymentSchema}


