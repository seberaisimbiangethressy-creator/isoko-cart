import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import { cartOpened } from "../ui/uiSlice"
import { selectCartCount } from "./cartSlice"

export default function CartBadge() {
  const count = useSelector(selectCartCount)
  const dispatch = useDispatch()

  return (
    <Button
      className="border border-stone-300"
      aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
      onClick={() => dispatch(cartOpened())}
    >
      Cart ({count})
    </Button>
  )
}
