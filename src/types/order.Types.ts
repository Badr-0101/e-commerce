import type { Tproduct } from "./products.Types"
 export type Torder = {
    id: number,
    items: Tproduct[],
     subtotal: number,
     userID: number,
}