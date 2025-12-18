"use client"

import { X } from "lucide-react"
import { useState } from "react"

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative bg-accent text-accent-foreground py-2 px-4 text-center text-sm font-medium">
      <p>
        🎉 New Arrivals Just Dropped! Get 20% Off Your First Order with Code:{" "}
        <span className="font-bold">WELCOME20</span>
      </p>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        aria-label="Close banner"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
