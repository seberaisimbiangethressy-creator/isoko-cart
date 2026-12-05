import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import { formatRWF } from "../../components/money"
import {
  cartCleared, couponRemoved, couponSubmitted,
  selectDeliveryFee, selectDiscount, selectSubtotal, selectTotal,
} from "./cartSlice"

function Row({ label, value, strong }) {
  return (
    <div className={`flex justify-between ${strong ? "text-lg font-bold" : ""}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default function CartSummary() {
  const dispatch = useDispatch()
  const subtotal = useSelector(selectSubtotal)
  const discount = useSelector(selectDiscount)
  const delivery = useSelector(selectDeliveryFee)
  const total = useSelector(selectTotal)
  const { coupon, couponError } = useSelector((s) => s.cart)
  const [code, setCode] = useState("")

  const submit = (e) => {
    e.preventDefault()
    if (!code.trim()) return
    dispatch(couponSubmitted(code))
    setCode("")
  }

  return (
    <div className="mt-auto space-y-3 border-t border-stone-200 pt-4">
      <form onSubmit={submit} className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          aria-label="Coupon code"
          placeholder="Coupon code"
          className="min-w-0 flex-1 rounded-lg border border-stone-300 px-3"
        />
        <Button type="submit" className="border border-stone-300">Apply</Button>
      </form>
      {couponError && <p role="alert" className="text-sm text-red-700">{couponError}</p>}
      {coupon && (
        <p className="text-sm">
          {coupon} applied{" "}
          <Button className="underline" onClick={() => dispatch(couponRemoved())}>Remove coupon</Button>
        </p>
      )}
      <dl>
        <Row label="Subtotal" value={formatRWF(subtotal)} />
        <Row label="Discount" value={`− ${formatRWF(discount)}`} />
        <Row label="Delivery" value={delivery ? formatRWF(delivery) : "Free"} />
        <Row label="Total" value={formatRWF(total)} strong />
      </dl>
      <div className="flex gap-2">
        <Button className="border border-stone-300" onClick={() => dispatch(cartCleared())}>Clear cart</Button>
        <Button className="flex-1 bg-emerald-700 text-white" onClick={() => alert("Demo only: no order was sent.")}>Checkout</Button>
      </div>
    </div>
  )
}
