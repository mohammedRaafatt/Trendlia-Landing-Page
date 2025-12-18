import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const products = [
  {
    id: 1,
    name: "Oversized Graphic Tee",
    price: "$35",
    originalPrice: "$45",
    image: "/oversized-graphic-tee-streetwear.jpg",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Chunky Platform Sneakers",
    price: "$89",
    originalPrice: "$120",
    image: "/chunky-platform-sneakers-trendy.jpg",
    badge: "New",
  },
  {
    id: 3,
    name: "Mini Crossbody Bag",
    price: "$42",
    image: "/mini-crossbody-bag-colorful.jpg",
    badge: "Hot",
  },
  {
    id: 4,
    name: "Vintage Denim Jacket",
    price: "$78",
    originalPrice: "$95",
    image: "/vintage-denim-jacket-streetwear.jpg",
  },
]

export function FeaturedProducts() {
  return (
    <section className="w-full py-20 md:py-32 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Collection</h2>
          <p className="max-w-[700px] text-muted-foreground text-lg leading-relaxed">
            Handpicked essentials that blend timeless design with modern functionality
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-border/50 hover:border-accent hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  {product.badge && (
                    <div className="absolute top-3 left-3 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold">
                      {product.badge}
                    </div>
                  )}
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button size="sm" className="bg-white text-black hover:bg-white/90">
                      Quick View
                    </Button>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    <Button variant="ghost" size="sm" className="hover:bg-accent hover:text-accent-foreground">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Button size="lg" variant="outline">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}
