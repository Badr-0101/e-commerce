import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosErrorHandler } from "@utils";
import type { Tproduct } from '@customTypes/products.Types';
import axios from "axios";

type Tresponse = Tproduct[]

 type TdataType =  "productsFullInfo" | "ProductIds"
const displayWishListItems = createAsyncThunk("wishList/displayItem", async (dataType:TdataType, thunkApi) => {

    const { rejectWithValue,  signal } = thunkApi
    
    try {
        
        const userWishList = await axios.get<{ productId: number }[]>(
            `/wishlist?userId=1`, { signal })
        
        if (!userWishList.data.length) {
            return { data: [], dataType: "empty" }
        }
        if (dataType === "ProductIds") {
            const concatid = userWishList.data.map((el) => el.productId)
            return { data: concatid, dataType: "ProductIds" }

        } else  {
            const concatid = userWishList.data
                .map((el) => `id=${el.productId}`).join("&")
            const response = await axios.get<Tresponse>(`/products?${concatid}`)
        
            return { data: response.data, dataType: "productsFullInfo" }
        }
        
    }
   catch (error)
    {
        return rejectWithValue(axiosErrorHandler(error))
    }
})
export default displayWishListItems