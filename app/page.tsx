"use client"

import { CityGrid } from "@/components/city-grid"
import { ContinentFilter } from "@/components/continent-filter"
import { HeroSection } from "@/components/hero-section"
import citiesData from "@/data/cities.json"
import { useMemo, useState } from "react"

export default function HomePage() {
  const [selectedContinent, setSelectedContinent] = useState("all")

  const filteredCities = useMemo(() => {
    if (selectedContinent === "all") {
      return citiesData.cities
    }
    return citiesData.cities.filter((city) => city.continent === selectedContinent)
  }, [selectedContinent])

  return (
    <main className="min-h-screen">
      <HeroSection />
      <ContinentFilter selectedContinent={selectedContinent} onContinentChange={setSelectedContinent} />
      <CityGrid cities={filteredCities} />
    </main>
  )
}
