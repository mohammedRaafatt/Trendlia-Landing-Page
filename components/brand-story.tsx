import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function BrandStory() {
  return (
    <section className="w-full py-16 md:py-24 bg-primary/10">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <img src="/diverse-group-of-young-gen-z-friends-wearing-trend.jpg" alt="Our design process" className="object-cover w-full h-full" />
          </div>
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-balance">
                Designed in Paris. Worn Everywhere.
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                We combine timeless elegance with everyday comfort — because fashion should feel as good as it looks.
                Every piece is crafted with care, sustainability, and your unique style in mind.
              </p>
            </div>
            <div>
              <Button
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
              >
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
