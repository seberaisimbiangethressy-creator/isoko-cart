import { createSelector, createSlice } from "@reduxjs/toolkit"

const COUPONS = { MURAKOZE10: 0.1, ISOKO20: 0.2 }
const initialState = { items: [], coupon: null, couponError: null }

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    itemAdded(state, action) {
      const { id, title, price, thumbnail, stock } = action.payload
      if (stock <= 0) return
      const existing = state.items.find((i) => i.id === id)
      if (existing) {
        if (existing.qty < stock) existing.qty += 1 // never exceed stock
      } else {
        state.items.push({ id, title, price, thumbnail, stock, qty: 1 })
      }
    },
    quantityChanged(state, action) {
      const { id, qty } = action.payload
      const item = state.items.find((i) => i.id === id)
      if (!item) return
      if (qty <= 0) state.items = state.items.filter((i) => i.id !== id)
      else item.qty = Math.min(qty, item.stock)
    },
    itemRemoved(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },
    couponSubmitted(state, action) {
      const code = action.payload.trim().toUpperCase()
      if (Object.hasOwn(COUPONS, code)) {
        state.coupon = code
        state.couponError = null
      } else {
        state.couponError = `"${code}" is not a valid coupon`
      }
    },
    couponRemoved(state) {
      state.coupon = null
      state.couponError = null
    },
    cartCleared() {
      return initialState
    },
  },
})

export const { itemAdded, quantityChanged, itemRemoved, couponSubmitted, couponRemoved, cartCleared } =
  cartSlice.actions
export default cartSlice.reducer

// Selectors
export const selectCartItems = (s) => s.cart.items
export const selectCartCount = (s) => s.cart.items.reduce((n, i) => n + i.qty, 0)
export const selectSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.qty, 0),
)
// No rounding here: prices are in USD, rounding happens when formatting RWF.
export const selectDiscount = createSelector(
  [selectSubtotal, (s) => s.cart.coupon],
  (subtotal, coupon) => subtotal * (COUPONS[coupon] ?? 0),
)
export const selectDeliveryFee = createSelector([selectSubtotal], (subtotal) =>
  subtotal === 0 || subtotal >= 50 ? 0 : 3,
)
export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectDeliveryFee],
  (subtotal, discount, delivery) => subtotal - discount + delivery,
)
