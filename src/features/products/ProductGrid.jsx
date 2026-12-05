import Button from "../../components/Button"
import ProductCard from "./ProductCard"
import { useProducts } from "./useProducts"

const GRID = "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"

export default function ProductGrid() {
  const { data, isPending, isError, refetch } = useProducts()

  if (isPending)
    return (
      <div className={GRID} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-stone-200" />
        ))}
      </div>
    )

  if (isError)
    return (
      <div role="alert">
        <p className="mb-2">Could not load products.</p>
        <Button className="border border-stone-300" onClick={() => refetch()}>Try again</Button>
      </div>
    )

  return (
    <ul className={GRID}>
      {data.map((p) => <ProductCard key={p.id} product={p} />)}
    </ul>
  )
}
