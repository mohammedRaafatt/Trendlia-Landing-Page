import Link from "next/link"
import { AnimateOnScroll } from "./animate-on-scroll"

const looks = [
  {
    id: 1,
    image: "/trendy-womens-summer-fashion-outfit.jpg",
    title: "Women's Summer",
    href: "/shop/look/1",
  },
  {
    id: 2,
    image: "/trendy-mens-urban-streetwear-outfit.jpg",
    title: "Men's Urban",
    href: "/shop/look/2",
  },
  {
    id: 3,
    image: "/trendy-womens-elegant-fashion-style.jpg",
    title: "Women's Elegant",
    href: "/shop/look/3",
  },
  {
    id: 4,
    image: "/trendy-mens-casual-fashion-outfit.jpg",
    title: "Men's Casual",
    href: "/shop/look/4",
  },
]

export function LookbookSection() {
  return (
    <AnimateOnScroll>
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Shop the Look</h2>
            <p className="max-w-[700px] text-muted-foreground text-lg">Get inspired by our curated style collections</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {looks.map((look, index) => (
              <AnimateOnScroll key={look.id} delay={index * 100}>
                <Link
                  href={look.href}
                  className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-muted transition-transform hover:scale-105"
                >
                  <img
                    src={look.image || "/placeholder.svg"}
                    alt={look.title}
                    className="object-cover w-full h-full transition-transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <h3 className="text-xl font-bold">{look.title}</h3>
                    <p className="text-sm text-white/90 mt-1">Shop this look →</p>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </AnimateOnScroll>
  )
}
