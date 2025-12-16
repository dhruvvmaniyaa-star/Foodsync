"use client"

import { Sparkles, TrendingUp, Utensils } from "lucide-react"

export function HeroSection() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/80 px-8 py-12 text-primary-foreground sm:px-12 sm:py-16">
      <div className="absolute inset-0 bg-[url('/abstract-food-pattern-subtle.jpg')] opacity-10" />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-card/10 blur-3xl" />

      <div className="relative">
        <div className="flex items-center gap-2 text-sm font-medium text-primary-foreground/80">
          <Sparkles className="h-4 w-4" />
          <span>Discover amazing flavors</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Find Your Perfect
          <br />
          <span className="text-accent-foreground">Meal Today</span>
        </h1>

        <p className="mt-4 max-w-md text-primary-foreground/80">
          Explore thousands of restaurants, cuisines, and dishes. Your next favorite meal is just a click away.
        </p>

        <div className="mt-8 flex flex-wrap gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-card/20">
              <Utensils className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">500+</p>
              <p className="text-sm text-primary-foreground/70">Restaurants</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-card/20">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">50K+</p>
              <p className="text-sm text-primary-foreground/70">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
