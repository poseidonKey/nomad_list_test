"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  const scrollToCities = () => {
    const citiesSection = document.getElementById("cities-section")
    citiesSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1600&q=80"
          alt="Modern coworking space background"
          fill
          priority
          className="object-cover"
        />
      </div>
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          디지털 노마드를 위한
          <br />
          <span className="text-yellow-300">최고의 도시 찾기</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-fade-in-delay">
          전 세계 노마드 친화적인 도시들을 한 눈에 비교해보세요
        </p>

        <Button
          onClick={scrollToCities}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold animate-fade-in-delay-2"
        >
          도시 탐색하기
        </Button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
