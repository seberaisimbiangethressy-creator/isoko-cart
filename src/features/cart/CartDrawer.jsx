import { useCallback, useEffect, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import { useKeyPress } from "../../hooks/useKeyPress"
import { cartClosed } from "../ui/uiSlice"
import CartItem from "./CartItem"
import CartSummary from "./CartSummary"
import { selectCartItems } from "./cartSlice"

export default function CartDrawer() {
  const open = useSelector((s) => s.ui.cartOpen)
  const items = useSelector(selectCartItems)
  const dispatch = useDispatch()
  const panelRef = useRef(null)
  const close = useCallback(() => dispatch(cartClosed()), [dispatch])

  useKeyPress("Escape", close)

  // Move focus into the drawer, and give it back when the drawer closes.
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    panelRef.current.focus()
    return () => previous?.focus()
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-10">
      <div className="absolute inset-0 bg-black/40" onClick={close} />
      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-label="Shopping cart"
        className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-white p-4 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Your cart</h2>
          <Button aria-label="Close cart" onClick={close}>✕</Button>
        </div>
        {items.length === 0 ? (
          <div className="py-12 text-center">
            <p className="mb-4">Your basket is empty. Add something fresh!</p>
            <Button className="bg-emerald-700 text-white" onClick={close}>Continue shopping</Button>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-stone-200">
              {items.map((item) => <CartItem key={item.id} item={item} />)}
            </ul>
            <CartSummary />
          </>
        )}
      </aside>
    </div>
  )
}
