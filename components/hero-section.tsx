"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { useState, useEffect } from "react"

const slides = [
  {
    badge: "✨ NEW DROP",
    title: "Fresh Fits for Your Vibe",
    subtitle: "Discover the latest trends that match your energy",
    cta: "Shop New Arrivals",
    image: "/trendy-new-arrival-fashion-products-display.jpg",
    bgGradient: "from-[#89CFF0]/20 via-[#F6D1D1]/30 to-[#FBAF00]/20",
    accentColor: "#89CFF0",
  },
  {
    badge: "🔥 HOT DEALS",
    title: "Up to 50% Off Everything",
    subtitle: "Limited time only - grab your favorites before they're gone",
    cta: "Shop Sale",
    image: "/fashion-sale-products-clothing-accessories.jpg",
    bgGradient: "from-[#F6D1D1]/30 via-[#FBAF00]/20 to-[#89CFF0]/20",
    accentColor: "#FBAF00",
  },
  {
    badge: "💫 TRENDING",
    title: "Most Loved Styles",
    subtitle: "See what everyone's obsessing over right now",
    cta: "Explore Bestsellers",
    image: "/bestseller-trending-fashion-products.jpg",
    bgGradient: "from-[#FBAF00]/20 via-[#89CFF0]/30 to-[#F6D1D1]/20",
    accentColor: "#F6D1D1",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className={`bg-gradient-to-br ${slides[currentSlide].bgGradient} transition-all duration-700`}>
        <div className="container px-4 md:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[550px] md:min-h-[650px] py-12 lg:py-0">
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-6 lg:space-y-8 z-10">
              {/* Badge */}
              <div className="animate-in fade-in slide-in-from-left duration-300">
                <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm md:text-base font-semibold text-foreground shadow-md">
                  {slides[currentSlide].badge}
                </span>
              </div>

              {/* Title */}
              <div className="space-y-3 lg:space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-tight text-balance animate-in fade-in slide-in-from-left duration-500">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg text-pretty animate-in fade-in slide-in-from-left duration-700">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              {/* CTA Button */}
              <div className="animate-in fade-in slide-in-from-left duration-1000">
                <Button
                  size="lg"
                  className="text-base md:text-lg px-8 md:px-10 py-6 md:py-7 rounded-full bg-cta hover:bg-cta/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  {slides[currentSlide].cta}
                  <Sparkles className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Right Image with Decorative Elements */}
            <div className="relative flex items-center justify-center lg:justify-end h-[400px] md:h-[500px] lg:h-[600px]">
              {/* Decorative circles */}
              <div
                className="absolute right-0 lg:right-[-10%] top-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] lg:w-[550px] lg:h-[550px] rounded-full transition-all duration-700"
                style={{ backgroundColor: slides[currentSlide].accentColor, opacity: 0.15 }}
              />
              <div className="absolute right-[5%] lg:right-[-5%] top-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[380px] md:h-[380px] lg:w-[480px] lg:h-[480px] bg-white rounded-full transition-all duration-700" />

              {/* Image */}
              <div className="relative z-10 w-full max-w-[280px] md:max-w-[350px] lg:max-w-[450px] animate-in fade-in zoom-in-95 duration-700">
                <img
                  key={currentSlide}
                  src={slides[currentSlide].image || "/placeholder.svg"}
                  alt={slides[currentSlide].title}
                  className="object-cover w-full h-full drop-shadow-2xl rounded-full aspect-square"
                />
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground p-2 md:p-3 rounded-full shadow-lg transition-all hover:scale-110 z-20 backdrop-blur-sm"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground p-2 md:p-3 rounded-full shadow-lg transition-all hover:scale-110 z-20 backdrop-blur-sm"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 md:h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-8 md:w-10 bg-cta"
                    : "w-2 md:w-3 bg-muted-foreground/40 hover:bg-muted-foreground/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
