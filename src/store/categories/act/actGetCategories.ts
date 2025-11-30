
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"
import type { Tcategory } from "@customTypes/categoriesTypes";
import { axiosErrorHandler } from "@utils";

type TResponse = Tcategory[]
const actGetCategories = createAsyncThunk(
    "categories/getCategories",
    async (_, thunkAPI) => {
        const {rejectWithValue,signal}= thunkAPI
        try {
            const response = await axios.get<TResponse>("/category",{signal})
            return response.data
        }
        catch (err) {
          return rejectWithValue(axiosErrorHandler(err))
        }
    })
     export default actGetCategories