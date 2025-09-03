"use client"
import { Button } from "@/components/ui/button"

const continents = [
  { id: "all", name: "전체", emoji: "🌍" },
  { id: "North America", name: "북미", emoji: "🌎" },
  { id: "Latin America", name: "라틴 아메리카", emoji: "💃" },
  { id: "Europe", name: "유럽", emoji: "🇪🇺" },
  { id: "Africa", name: "아프리카", emoji: "🌍" },
  { id: "Middle East", name: "중동", emoji: "🕌" },
  { id: "Asia", name: "아시아", emoji: "⛩️" },
  { id: "Oceania", name: "오세아니아", emoji: "🏄" },
]

interface ContinentFilterProps {
  selectedContinent: string
  onContinentChange: (continent: string) => void
}

export function ContinentFilter({ selectedContinent, onContinentChange }: ContinentFilterProps) {
  return (
    <section className="py-8 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap gap-3 justify-center">
          {continents.map((continent) => (
            <Button
              key={continent.id}
              variant={selectedContinent === continent.id ? "default" : "outline"}
              onClick={() => onContinentChange(continent.id)}
              className={`flex items-center gap-2 px-4 py-2 transition-all duration-200 ${
                selectedContinent === continent.id
                  ? "bg-secondary text-secondary-foreground shadow-md scale-105"
                  : "hover:bg-muted hover:scale-105"
              }`}
            >
              <span className="text-lg">{continent.emoji}</span>
              <span className="font-medium">{continent.name}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
