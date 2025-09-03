import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface City {
  id: number
  name: string
  country: string
  continent: string
  rank: number
  cost_per_month: number
  internet_speed: number
  overall_rating: number
  temperature: number
  image_url: string
  coordinates: [number, number]
}

interface CityGridProps {
  cities: City[]
}

export function CityGrid({ cities }: CityGridProps) {
  return (
    <section id="cities-section" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">노마드 친화적인 도시들</h2>
          <p className="text-xl text-muted-foreground">
            전 세계에서 가장 인기 있는 디지털 노마드 도시 {cities.length}곳
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cities.map((city) => (
            <Card
              key={city.id}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer bg-card border-border"
            >
              <CardHeader className="p-0">
                <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                  <Image
                    src={city.image_url || "/placeholder.svg"}
                    alt={`${city.name}, ${city.country}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground font-bold">
                      #{city.rank}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="outline" className="bg-background/90 text-foreground">
                      ⭐ {city.overall_rating}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4">
                <CardTitle className="text-xl font-bold text-card-foreground mb-2">{city.name}</CardTitle>
                <p className="text-muted-foreground mb-4">{city.country}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">💵 월 생활비</span>
                    <span className="font-semibold text-card-foreground">
                      ${city.cost_per_month.toLocaleString()}/mo
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">📡 인터넷 속도</span>
                    <span className="font-semibold text-card-foreground">{city.internet_speed} Mbps</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">🌡️ 현재 기온</span>
                    <span className="font-semibold text-card-foreground">{city.temperature}°C</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
