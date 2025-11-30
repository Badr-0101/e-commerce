
import { createSlice } from "@reduxjs/toolkit";
import type{ Tloading } from '../../types/shared.Types';
import actAuthRegister from "./act/actAuthRegister";
import actAuthLogin from "./act/actAuthLogin";



type TinitialState = {
    accessToken: string|null,
    user: {
        email: string,
        firstName: string,
        lastName: string,
        id: number,
    }|null
    loading: Tloading,
    error: null | string
}
const initialState: TinitialState = {
    accessToken: null,
    user:null,
    loading: "idle",
    error:null
} 

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers: {
        resetUi: (state) => {
            state.loading = "idle";
            state.error = null;
        },
        logOut: (state) => {
            state.accessToken = null;
            state.user = null;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(actAuthLogin.pending, (state) => {
            state.loading = "loading"
            state.error = null
        })
        builder.addCase(actAuthLogin.fulfilled, (state,action) => {
            state.loading = "succeeded"
            state.error = null
            state.accessToken = action.payload.accessToken
            state.user = action.payload.user
        })
      
      
           builder.addCase(actAuthLogin.rejected, (state, action) => {
            state.loading = "failed"
            if (action.payload && typeof action.payload === "string") {
                state.error = action.payload
            }

        })
    }
        
    
})
export const  {resetUi ,logOut} =  authSlice.actions
export {actAuthRegister , actAuthLogin}
export default authSlice.reducer