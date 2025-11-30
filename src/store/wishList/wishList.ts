import { createSlice } from '@reduxjs/toolkit';
import likeToggle from './act/actLikeToggle';
import displayWishListItems from "@store/wishList/act/actDsiplayWishListItem"
import  {logOut} from "@store/auth/authSlice"
import type { Tloading } from '@customTypes/shared.Types';
import type { Tproduct } from '@customTypes/products.Types';


interface IwishlistState{
    itemId: number[],
    itemFullInfo: Tproduct[],
    loading: Tloading
    error:null| string
    
}
const initialState: IwishlistState = {
    itemId: [],
    itemFullInfo:[],
    loading:"idle",
    error:null
}
const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        productCleanUp: (state) => {
            state.itemFullInfo = []
        }
    },
    extraReducers: (builder) => {
        builder.addCase(likeToggle.pending, (state) => {
            state.loading = "loading"
            state.error = null;
        })
        builder.addCase(likeToggle.fulfilled, (state, action) => {
            state.loading = "succeeded"
            if (action.payload.type === "add") {
            
                state.itemId.push(action.payload.id)
            } else {
                state.itemId = state.itemId.filter((el) => (el !== action.payload.id))
                state.itemFullInfo = state.itemFullInfo.filter((el) => (el.id !== action.payload.id))
            }
        })
        builder.addCase(likeToggle.rejected, (state, action) => {
            if (action.payload && typeof (action.payload) === "string") {
                state.error = action.payload
            }
        })

        builder.addCase(displayWishListItems.pending, (state) => {
            state.loading = "loading"
            state.error = null;
        })
        builder.addCase(displayWishListItems.fulfilled, (state,action) => {
            state.loading = "succeeded"
            if (action.payload.dataType === "ProductIds") {
                state.itemId = action.payload.data as number[] 
            }
            else if (action.payload.dataType === "productsFullInfo") {
                state.itemFullInfo = action.payload.data as Tproduct[]
            }


        })
        builder.addCase(displayWishListItems.rejected, (state, action) => {
            state.loading = "failed";
        if (action.payload && typeof action.payload === "string") {
            state.error = action.payload;
        }
        })
        builder.addCase(logOut, (state) => {
            state.itemId = [];
            state.itemFullInfo = [];
        })
    }
})
export { likeToggle }
export {displayWishListItems}
export const {productCleanUp} = wishlistSlice.actions
export default wishlistSlice.reducer