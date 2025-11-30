import { z } from "zod"



const signUpSchema = z.object({

  firstName: z.string().min(1, { message: "first Name is required" }),
  lastName: z.string().min(1, { message: "last Name is required" }),
  email: z.string().min(1, { message: "email is required" }).email(),
  password: z.string().min(1, { message: "password is required" })
    .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&^_-]{8,}$/, { message: "password should contain special character" }),
  confirmPassword: z.string().min(1,{message:"confirm Password is required"})
}).refine(input => input.password === input.confirmPassword, { message: "password and confirmPassword is not match", path: ["confirmPassword"] })

 

export {signUpSchema } 
