import Link from "next/link"

const categories = [
  {
    name: "Women",
    description: "Elevate your workwear",
    image: "/women-s-fashion-trendy-casual-outfit.jpg",
    href: "/shop/women",
  },
  {
    name: "Men",
    description: "Weekend essentials",
    image: "/men-s-fashion-casual-modern-style.jpg",
    href: "/shop/men",
  },
  {
    name: "Accessories",
    description: "Complete the look",
    image: "/fashion-accessories-bags-jewelry.jpg",
    href: "/shop/accessories",
  },
  {
    name: "New Arrivals",
    description: "Fresh styles just in",
    image: "/new-fashion-arrivals-trendy-clothing.jpg",
    href: "/shop/new",
  },
]

export function FeaturedCategories() {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Shop by Category</h2>
          <p className="max-w-[700px] text-muted-foreground text-lg">Find exactly what you're looking for</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-2xl aspect-square bg-muted transition-transform hover:scale-105"
            >
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="object-cover w-full h-full transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm text-white/90">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
