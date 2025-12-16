"use client"

import { useState } from "react"
import { Star, Clock, ChevronDown, ChevronUp, Award } from "lucide-react"
import type { Restaurant } from "@/lib/data"
import { cn } from "@/lib/utils"

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [isMenuExpanded, setIsMenuExpanded] = useState(false)

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
      {restaurant.promoted && (
        <div className="absolute left-3 top-3 z-10 rounded-md bg-accent px-2 py-1 text-xs font-semibold text-accent-foreground">
          Promoted
        </div>
      )}

      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <h3 className="text-lg font-bold text-card">{restaurant.name}</h3>
            <p className="text-sm text-card/80">{restaurant.cuisine.join(", ")}</p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-accent px-2 py-1">
            <Star className="h-3.5 w-3.5 fill-accent-foreground text-accent-foreground" />
            <span className="text-sm font-bold text-accent-foreground">{restaurant.rating}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {restaurant.deliveryTime}
            </span>
            <span>{restaurant.priceRange}</span>
          </div>
          <span className="text-xs">{restaurant.reviews.toLocaleString()} reviews</span>
        </div>

        <button
          onClick={() => setIsMenuExpanded(!isMenuExpanded)}
          className="mt-4 flex w-full items-center justify-between rounded-xl bg-secondary/50 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <span>View Menu</span>
          {isMenuExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out",
            isMenuExpanded ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div className="space-y-3">
              {restaurant.menu.map((item, index) => (
                <div key={index} className="flex items-start justify-between rounded-xl bg-muted/30 p-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {item.isVeg ? (
                        <div className="flex h-4 w-4 items-center justify-center rounded-sm border border-accent">
                          <div className="h-2 w-2 rounded-full bg-accent" />
                        </div>
                      ) : (
                        <div className="flex h-4 w-4 items-center justify-center rounded-sm border border-primary">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        </div>
                      )}
                      <span className="font-medium text-foreground">{item.name}</span>
                      {item.isBestseller && (
                        <span className="flex items-center gap-1 rounded bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary">
                          <Award className="h-3 w-3" />
                          Bestseller
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <span className="ml-4 font-semibold text-foreground">₹{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
