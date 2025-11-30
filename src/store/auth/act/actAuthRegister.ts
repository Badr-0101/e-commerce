import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { axiosErrorHandler } from "@utils/index"

type TformData = {
    firstName: string,
    lastName: string,
    email: string,
    password:string
}

const actAuthRegister = createAsyncThunk("auth/actAuthRegister", async (formData: TformData, thunk) => {
    
    const { rejectWithValue } = thunk
    
        try {
            const res = await axios.post("/register", formData)
            return res.data
        }
        catch (error) {
            return  axiosErrorHandler(rejectWithValue(error))
    }
})

export default actAuthRegister