
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
import type { RootState } from "@store/index";

const actPlacOrder = createAsyncThunk("order/actPlaceOrder", async (subtotal: number, thunkApi) => {
    
    const { rejectWithValue, getState } = thunkApi
    const { cart, auth } = getState() as RootState
    
    const orderItem = cart.itemFullInfo.map((el) => ({
        id: el.id,
        title: el.title,
        price: el.price,
        img: el.img,
        quantity: cart.item[el.id],
    }))
    try {
        const resp = await axios.post("/orders", {
            userID: auth.user?.id,
            items: orderItem,
            subtotal
        });
        return resp.data
    } catch (error) {
        return rejectWithValue(axiosErrorHandler(error))
    }
    
    
})

export default actPlacOrder