type HeaderProps = {
  cartCount: number
}

function Header({ cartCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 pt-4">
        <h1 className="text-2xl font-mono text-pink-300">
          MyShop.
        </h1>

        <div className="flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 texttext-indigo-700">
          <span>🛒</span>
                  <span className="font-medium">
                    Cart ({cartCount})
                  </span>
        </div>
      </div>
    </header>
  )
}

export default Header
