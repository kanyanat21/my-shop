import type { Product } from './ProductCard'

export type CartItem = {
  product: Product
  quantity: number
}

type CartSummaryProps = {
  items: CartItem[]
  total: number
  onIncrease: (productId: number) => void
  onDecrease: (productId: number) => void
}

function CartSummary({
  items,
  total,
  onIncrease,
  onDecrease,
}: CartSummaryProps) {
  return (
    <aside className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold text-pink-300">
        Shopping Cart
      </h2>

      {items.length === 0 ? (
        <p className="py-6 text-center text-gray-400">
          Your cart is empty
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex items-center justify-between gap-3 border-b pb-4"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-gray-800">
                  {item.product.name}
                </p>

                <p className="text-sm text-gray-500">
                  ฿{item.product.price.toLocaleString()} × {item.quantity}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDecrease(item.product.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-gray-100"
                  aria-label={`ลดจำนวน ${item.product.name}`}
                >
                  −
                </button>

                <span className="w-6 text-center">
                  {item.quantity}
                </span>

                <button
                  onClick={() => onIncrease(item.product.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-gray-100"
                  aria-label={`เพิ่มจำนวน ${item.product.name}`}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between border-t pt-4">
        <span className="font-medium text-gray-600">
          Total
        </span>

        <span className="text-2xl font-bold text-pink-600">
          ฿{total.toLocaleString()}
        </span>
      </div>

      <button
        disabled={items.length === 0}
        className="mt-4 w-full rounded-lg bg-pink-300 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Checkout
      </button>
    </aside>
  )
}

export default CartSummary
