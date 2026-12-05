import Header from "./components/Header"
import CartDrawer from "./features/cart/CartDrawer"
import ProductGrid from "./features/products/ProductGrid"

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Header />
      <main className="mx-auto max-w-6xl p-4">
        <ProductGrid />
      </main>
      <CartDrawer />
    </div>
  )
}
