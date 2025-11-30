import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "..";

const selectedItems = (state: RootState) => state.cart.item

export const getCarTotalquntits = createSelector([selectedItems], (item) => {
    return Object.values(item).reduce((acc, corent) => { return acc + corent }, 0)
})
