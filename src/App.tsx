// import './App.css'
import { useState } from 'react'
import Header from './components/Header'
import ProductCard, {
  type Product,
} from './components/ProductCard'
import CartSummary, {
  type CartItem,
} from './components/CartSummary'

const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 1290,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    description: 'Wireless headphones with great sound quality.',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 2490,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    description: 'Track your activity and stay connected.',
  },
  {
    id: 3,
    name: 'Backpack',
    price: 890,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    description: 'A stylish backpack for everyday use.',
  },
  {
    id: 4,
    name: 'Camera',
    price: 5990,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    description: 'Capture your favorite moments.',
  },
]

function App() {
  // State: เก็บรายการสินค้าในตะกร้า
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  // เพิ่มสินค้าเข้าตะกร้า
  function addToCart(product: Product) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.product.id === product.id,
      )

      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...prevItems, { product, quantity: 1 }]
    })
  }

  // เพิ่มจำนวนสินค้าในตะกร้า
  function increaseQuantity(productId: number) {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  // ลดจำนวนสินค้า ถ้าเหลือ 0 จะลบรายการออก
  function decreaseQuantity(productId: number) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  // Derived Data: คำนวณจำนวนสินค้ารวม ไม่ต้องเก็บเป็น State
  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  )

  // Derived Data: คำนวณยอดรวมราคา ไม่ต้องเก็บเป็น State
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartCount={cartCount} />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-pink-300">
            Our Products
          </h2>

          <p className="mt-2 text-gray-500">
            Discover products you will love.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Product List */}
          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </section>

          {/* Cart */}
          <section>
            <CartSummary
              items={cartItems}
              total={total}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
            />
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
