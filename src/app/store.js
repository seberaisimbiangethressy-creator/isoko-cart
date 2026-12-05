import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "../features/cart/cartSlice"
import uiReducer from "../features/ui/uiSlice"

const KEY = "isoko-cart"

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    // an old coupon error should not come back after a refresh
    return saved ? { ...saved, couponError: null } : undefined
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: { cart: cartReducer, ui: uiReducer },
  preloadedState: { cart: loadCart() },
})

// Only the cart is persisted, so the drawer always starts closed.
store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState().cart))
  } catch {
    // storage full or blocked: the app still works, it just won't persist
  }
})
