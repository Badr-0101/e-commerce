
import type{ Tproduct } from '@customTypes/products.Types';
import type{Tloading} from "@customTypes/shared.Types"
import { createSlice } from '@reduxjs/toolkit'
import actGetProduct from './act/actGetProductsByCatPrefix'

interface IproductStats {
  records: Tproduct[],
  loading: Tloading,
  error: string |null
  
}

const initialState:IproductStats = {
  records: [],
  loading: "idle",
  error: null,
}
  
const ProductsSlice = createSlice({
    name: "categories",
    initialState,
  reducers: {
    productCleanUp: (state) => {
      state.records = []
    }
  },
  extraReducers: (builder) => {
    builder.addCase(actGetProduct.pending, (state) => {
      state.loading = "loading";
      state.error = null;
        
    })
    builder.addCase(actGetProduct.fulfilled, (state,action) => {
      state.loading = "succeeded";
      state.records = action.payload;
    })
      builder.addCase(actGetProduct.rejected, (state,action) => {
        state.loading = "failed";
        if (action.payload && typeof action.payload === "string") {
            state.error = action.payload;
        }
       
      })
    
      
      
    }
})
export  const  {productCleanUp} = ProductsSlice.actions
export {actGetProduct}
export default ProductsSlice.reducer