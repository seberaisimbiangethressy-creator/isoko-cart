import CartBadge from "../features/cart/CartBadge"

export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <h1 className="text-2xl font-bold text-emerald-800">Isoko</h1>
        <CartBadge />
      </div>
    </header>
  )
}
