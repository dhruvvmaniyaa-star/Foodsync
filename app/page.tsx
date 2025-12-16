"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { CityFilter } from "@/components/city-filter"
import { CuisineFilter } from "@/components/cuisine-filter"
import { RestaurantCard } from "@/components/restaurant-card"
import { HeroSection } from "@/components/hero-section"
import { Chatbot } from "@/components/chatbot"
import { restaurants } from "@/lib/data"

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCity = selectedCity === "All Cities" || restaurant.city === selectedCity
      const matchesCuisine =
        selectedCuisine === "All" ||
        restaurant.cuisine.some((c) => c.toLowerCase().includes(selectedCuisine.toLowerCase()))
      const matchesSearch =
        searchQuery === "" ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
        restaurant.menu.some((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesCity && matchesCuisine && matchesSearch
    })
  }, [selectedCity, selectedCuisine, searchQuery])

  return (
    <div className="min-h-screen bg-background">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <HeroSection />

        <div className="mt-10 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Explore Restaurants</h2>
              <p className="mt-1 text-muted-foreground">{filteredRestaurants.length} restaurants found</p>
            </div>
            <CityFilter selectedCity={selectedCity} setSelectedCity={setSelectedCity} />
          </div>

          <CuisineFilter selectedCuisine={selectedCuisine} setSelectedCuisine={setSelectedCuisine} />
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <div className="mt-16 flex flex-col items-center justify-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
              <span className="text-4xl">🍽️</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-foreground">No restaurants found</h3>
            <p className="mt-2 max-w-md text-muted-foreground">
              Try adjusting your filters or search query to discover more delicious options.
            </p>
          </div>
        )}
      </main>

      <footer className="mt-16 border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">S</span>
              </div>
              <span className="font-semibold text-foreground">Smart Food Finder</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 Smart Food Finder. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Chatbot />
    </div>
  )
}
