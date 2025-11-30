
import { createSlice } from "@reduxjs/toolkit";
import type{ Torder } from "@customTypes/order.Types";
import type { Tloading } from '@customTypes/shared.Types';
import actPlacOrder from "@store/order/act/actPlaceOrder";
import actGetUserOrders from "./act/actGetUserOrders";

interface IorderSlice  {
    orders: Torder[],
    loading: Tloading,
    error: string | null
    
    
}
const initialState :IorderSlice={
    orders: [],
    loading: "idle",
    error:null
}
const orderSlice = createSlice({
    name: "order",
    initialState,
    reducers: {
          resetloadingStatus: (state) => {
            state.loading = "idle"
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder.addCase(actPlacOrder.pending, (state) => {
            state.loading = "loading"
            state.error = null
        })
        builder.addCase(actPlacOrder.fulfilled, (state,action) => {
            state.loading = "succeeded"
            state.orders = action.payload
            state.error = null
        })
        builder.addCase(actPlacOrder.rejected, (state,action) => {
            state.loading = "failed"
            if (action.payload  && typeof( action.payload ) === "string") {
                    state.error = action.payload  
            }
        })

          builder.addCase(actGetUserOrders.pending, (state) => {
            state.loading = "loading"
            state.error = null
        })
        builder.addCase(actGetUserOrders.fulfilled, (state,action) => {
            state.loading = "succeeded"
            state.orders = action.payload
            state.error = null
        })
        builder.addCase(actGetUserOrders.rejected, (state,action) => {
            state.loading = "failed"
            if (action.payload  && typeof( action.payload ) === "string") {
                    state.error = action.payload  
            }
        })
    }
        
    
})
export { actPlacOrder ,actGetUserOrders }
export const  {resetloadingStatus} = orderSlice.actions
export default orderSlice.reducer