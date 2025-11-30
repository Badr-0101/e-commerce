import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import {axiosErrorHandler} from "@utils/index"

type TformData = {
    email: string,
    password:string
}
type Tresponse = {
    accessToken: string,
    user: {
        email: string,
        firstName: string,
        lastName: string,
        id: number,
    }
}
const actAuthLogin = createAsyncThunk("auth/actAuthLogin", async (formData:TformData, thunk) => {
    const { rejectWithValue } = thunk

    try {
        
        
        const resp = await axios.post<Tresponse>("/login", formData)
       
        return resp.data
    } catch (error) {
        return rejectWithValue(axiosErrorHandler(error))
    }
})
export default actAuthLogin