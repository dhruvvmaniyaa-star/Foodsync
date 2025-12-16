"use client"

import { cuisineFilters } from "@/lib/data"
import { cn } from "@/lib/utils"

interface CuisineFilterProps {
  selectedCuisine: string
  setSelectedCuisine: (cuisine: string) => void
}

export function CuisineFilter({ selectedCuisine, setSelectedCuisine }: CuisineFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {cuisineFilters.map((cuisine) => (
        <button
          key={cuisine}
          onClick={() => setSelectedCuisine(cuisine)}
          className={cn(
            "whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
            selectedCuisine === cuisine
              ? "bg-foreground text-background"
              : "bg-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {cuisine}
        </button>
      ))}
    </div>
  )
}
