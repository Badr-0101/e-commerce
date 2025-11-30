
import { createSlice } from "@reduxjs/toolkit";
import type{Tproduct} from "@customTypes/products.Types"
import {getCarTotalquntits} from "@store/cart/slector"
import actGetProductByItem from "./actGetProductByItem";
import type { Tloading } from "@customTypes/shared.Types";

type TinitialState = {
    item: { [key: number]: number },
    itemFullInfo: Tproduct[],
    loading: Tloading,
    error: null | string
}

const initialState: TinitialState = {
    item: {},
    itemFullInfo: [],
    loading: "idle",
    error: null
};

const CartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        
        addToCart: (state, action) => {
            const id = action.payload
            if (state.item[id]) {
                state.item[id] ++
            } else {
                state.item[id] =1
            }
        
        },

        changeQuantity: (state, action) => {
            state.item[action.payload.id] = action.payload.quantity;
        },
        removeItemFromCart: (state, action) => {
            delete state.item[action.payload]
            state.itemFullInfo=state.itemFullInfo.filter((el)=>el.id !== action.payload)
        },
        cartCleanUP: (state) => {
                state.itemFullInfo = []
        },
        clearCartAfterPlaceOrder: (state) => {
            state.item = {};
            state.itemFullInfo=[]
            
        },
    
    
    },
    extraReducers: (builder) => {
        builder.addCase(actGetProductByItem.pending, (state) => {
            state.loading = "loading";
            state.error = null;
        })
        builder.addCase(actGetProductByItem.fulfilled, (state, action) => {
            state.loading = "succeeded";
            state.itemFullInfo = action.payload;
        })
        builder.addCase(actGetProductByItem.rejected, (state, action) => {
            state.loading = "failed";
            if (action.payload  && typeof (action.payload) === "string"){
                state.error = action.payload
            }
        })
            
        
    }
})


export { getCarTotalquntits,actGetProductByItem }

export const {addToCart , changeQuantity , removeItemFromCart,cartCleanUP,clearCartAfterPlaceOrder} = CartSlice.actions
export default CartSlice.reducer