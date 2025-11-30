import { createSlice } from "@reduxjs/toolkit";
import type { Tproduct } from "@customTypes/products.Types";
import type { Tloading } from "@customTypes/shared.Types";
import actGetTrendItems from "@store/trendItems/act/actGetTrendItems"


type TtrendItems = {
    items : Tproduct[]
    loading: Tloading,
    error: string | null,
    
    
}

const initialState: TtrendItems = {
    items: [],
    loading: "idle",
    error:null
}

const trendItemsSlice = createSlice(
    {
        name: "trendItems",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder.addCase(actGetTrendItems.pending, (state) => {
                state.loading = "idle"
                state.error = null
            })
            builder.addCase(actGetTrendItems.fulfilled, (state,action) => {
                state.loading = "succeeded";
                state.items = action.payload
                state.error = null
            })
             builder.addCase(actGetTrendItems.rejected, (state,action) => {
                state.loading = "succeeded";
                 if (action.payload && typeof action.payload === "string") {
                    state.error = action.payload
                }
            })
        }
    }
);
export {actGetTrendItems}
export default trendItemsSlice.reducer