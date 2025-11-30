
import { configureStore ,combineReducers } from '@reduxjs/toolkit'
import categoriesSlice from "@store/categories/categoriesSlice"
import ProductsSlice from "@store/products/productSlice"
import CartSlice from "@store/cart/cartSlice"
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage' 
import wishlist from "@store/wishList/wishList"
import authSlice from "@store/auth/authSlice"
import orderSlice from './order/orderSlice'
import  trendItemsSlice from "@store/trendItems/trendItemsSlice"
const rootPersistConfig = {
  key: "root",
  storage,
  whitelist:["auth","cart"]
}

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist:["user","accessToken"]
}
const cartPersistConfig = {
  key: "cart",
  storage,
  whitelist:["item"]
}

const rootReducer = combineReducers ( {
  categoriesSlice,
  ProductsSlice,
  cart: persistReducer(cartPersistConfig, CartSlice),
  wishlist:wishlist,
  auth: persistReducer(authPersistConfig, authSlice),
  orderSlice: orderSlice,
  trendItemsSlice

})
const persistedReducer = persistReducer(rootPersistConfig,rootReducer) 


export const store = configureStore({
  reducer:persistedReducer,
})



 export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
