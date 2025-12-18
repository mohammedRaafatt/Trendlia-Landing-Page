import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    rating: 5,
    text: "Absolutely love the quality! The fabric is so soft and the fit is perfect. Will definitely be ordering more.",
    product: "Summer Linen Dress",
    image: "/customer-review-photo-fashion-item-1.jpg",
  },
  {
    id: 2,
    name: "Alex K.",
    rating: 5,
    text: "Fast shipping and amazing customer service. The pieces are even better in person. Highly recommend!",
    product: "Classic Denim Jacket",
    image: "/customer-review-photo-fashion-item-2.jpg",
  },
  {
    id: 3,
    name: "Emma L.",
    rating: 5,
    text: "Finally found a brand that combines style with sustainability. Every purchase feels good!",
    product: "Organic Cotton Tee",
    image: "/customer-review-photo-fashion-item-3.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-secondary/10">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">What Our Customers Say</h2>
          <p className="max-w-[700px] text-muted-foreground text-lg">Join thousands of happy customers</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-card rounded-2xl p-6 shadow-lg border border-border/50">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 mb-4 leading-relaxed">{testimonial.text}</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
