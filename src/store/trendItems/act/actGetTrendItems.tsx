import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";

const actGetTrendItems = createAsyncThunk("trendItems/getTrendItems", async (_, thunkApi) => {
    const { rejectWithValue } = thunkApi
    try {
        const resp = await axios.get("/TrendItems")
       
        return resp.data
    } catch (error) {
        return rejectWithValue(axiosErrorHandler(error))
    }
})

export default actGetTrendItems