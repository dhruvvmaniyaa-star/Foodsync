"use client"

import { cities } from "@/lib/data"
import { cn } from "@/lib/utils"

interface CityFilterProps {
  selectedCity: string
  setSelectedCity: (city: string) => void
}

export function CityFilter({ selectedCity, setSelectedCity }: CityFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {cities.map((city) => (
        <button
          key={city}
          onClick={() => setSelectedCity(city)}
          className={cn(
            "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200",
            selectedCity === city
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          )}
        >
          {city}
        </button>
      ))}
    </div>
  )
}
