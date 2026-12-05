import { useDispatch } from "react-redux"
import Button from "../../components/Button"
import { formatRWF } from "../../components/money"
import { itemRemoved, quantityChanged } from "./cartSlice"

export default function CartItem({ item }) {
  const dispatch = useDispatch()
  const setQty = (qty) => dispatch(quantityChanged({ id: item.id, qty }))

  return (
    <li className="flex gap-3 py-3">
      <img src={item.thumbnail} alt="" className="size-16 object-contain" />
      <div className="flex-1">
        <p className="font-medium">{item.title}</p>
        <p className="text-sm text-stone-600">{formatRWF(item.price)}</p>
        <div className="mt-1 flex items-center gap-2">
          <Button className="border" aria-label={`Decrease ${item.title}`} onClick={() => setQty(item.qty - 1)}>−</Button>
          <span aria-live="polite">{item.qty}</span>
          <Button className="border" aria-label={`Increase ${item.title}`} disabled={item.qty >= item.stock} onClick={() => setQty(item.qty + 1)}>+</Button>
        </div>
      </div>
      <Button className="self-start" aria-label={`Remove ${item.title}`} onClick={() => dispatch(itemRemoved(item.id))}>✕</Button>
    </li>
  )
}
