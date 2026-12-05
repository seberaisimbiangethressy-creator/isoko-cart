import { useDispatch } from "react-redux"
import Button from "../../components/Button"
import { formatRWF } from "../../components/money"
import { itemAdded } from "../cart/cartSlice"

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const soldOut = product.stock <= 0

  return (
    <li className="flex flex-col rounded-xl border border-stone-200 bg-white p-3">
      <img src={product.thumbnail} alt="" className="aspect-square w-full object-contain" />
      <h2 className="mt-2 font-semibold">{product.title}</h2>
      <p className="mb-3 text-stone-600">{formatRWF(product.price)}</p>
      <Button
        className="mt-auto bg-emerald-700 text-white"
        disabled={soldOut}
        onClick={() => dispatch(itemAdded(product))}
      >
        {soldOut ? "Out of stock" : "Add to cart"}
      </Button>
    </li>
  )
}
