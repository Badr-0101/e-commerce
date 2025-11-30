

import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"
import type { Tproduct } from "@customTypes/products.Types";
import { axiosErrorHandler } from "@utils";

type TResponse=  Tproduct[]
const actGetProduct = createAsyncThunk(
    "product/actGetProductsByCatPrefix",
    async (prefix:string, thunkAPI) => {
        const {rejectWithValue ,signal}= thunkAPI
        try {
            const response = await axios.get<TResponse>( `/products?cat_prefix=${prefix}`,{signal})
            return response.data
        }
        catch (err) {
         
                return rejectWithValue(axiosErrorHandler(err))
           
        }
    })
     export default actGetProduct