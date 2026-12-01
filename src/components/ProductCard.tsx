export type Product = {
  id: number
  name: string
  price: number
  image: string
  description: string
}

type ProductCardProps = {
  product: Product
  onAddToCart: (product: Product) => void
}


function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <img
        src={product.image}
        alt={product.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-pink-300">
            ฿{product.price.toLocaleString()}
          </span>

          <button
            onClick={() => onAddToCart(product)}
            className="rounded-lg bg-pink-300 px-4 py-2 text-white transition hover:bg-pink-300"
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
