
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from '..';
import axios from "axios";
import type { Tproduct } from "@customTypes/products.Types";
import { axiosErrorHandler } from "@utils";
type Tresponse = Tproduct[]

const actGetProductByItem = createAsyncThunk("cart/getPorductByItem", async (_, thunkApi) => {

    const { rejectWithValue, fulfillWithValue, getState ,signal } = thunkApi
    
    const { cart } = getState() as RootState;

    const concatIds = Object.keys(cart.item).map((el) => `id=${el}`).join("&")

    const itemsId = Object.keys(cart.item)

    if(!itemsId.length ) {
        return fulfillWithValue([])
    }
    
    try {
        const response = await axios.get<Tresponse>(`/products?${concatIds}`,{signal})
        return response.data
    } catch (error)
    {
       return rejectWithValue(axiosErrorHandler(error))
    }

})
export default actGetProductByItem