import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
import type { RootState } from "@store/index";
import type { Torder } from "@customTypes/order.Types"

type Tresponse = Torder

const actGetUserOrders = createAsyncThunk("auth/actGetUserOrders", async (_, thunkApi) => {

    const { rejectWithValue, signal, getState } = thunkApi
    const { auth } = getState() as RootState
    
    try {

        const resp = await axios.get<Tresponse>(`/orders?userId=${auth.user?.id}`,{signal})
        return resp.data

    } catch (error) {
        rejectWithValue(axiosErrorHandler(error))
    }
})

export default actGetUserOrders