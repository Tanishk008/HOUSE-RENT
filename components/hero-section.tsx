"use client"

import Image from "next/image"
import { Search, MapPin, ArrowRight } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function HeroSection() {
  const router = useRouter()
  const [location, setLocation] = useState("")
  const [propertyType, setPropertyType] = useState("")

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (location) params.set("search", location)
    if (propertyType) params.set("type", propertyType)
    router.push(`/properties?${params.toString()}`)
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-house.jpg"
          alt="Beautiful home"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Over 10,000+ properties listed
          </div>
          
          <h1 className="text-balance font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Find Your Perfect
            <span className="relative ml-3 inline-block">
              <span className="relative z-10 text-primary">Home</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 10C50 4 150 4 198 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary/30" />
              </svg>
            </span>
          </h1>
          
          <p className="mt-6 text-pretty text-lg text-muted-foreground sm:text-xl leading-relaxed">
            Discover thousands of rental properties in your desired location. 
            From cozy apartments to spacious family homes, find the space that fits your lifestyle.
          </p>

          <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-lg sm:flex-row sm:items-center sm:gap-2">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Enter city or neighborhood"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="h-12 border-0 bg-transparent pl-10 text-base shadow-none focus-visible:ring-0"
              />
            </div>
            
            <div className="h-8 w-px bg-border hidden sm:block" />
            
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className="h-12 w-full border-0 bg-transparent shadow-none focus:ring-0 sm:w-[180px]">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="condo">Condo</SelectItem>
                <SelectItem value="townhouse">Townhouse</SelectItem>
                <SelectItem value="studio">Studio</SelectItem>
              </SelectContent>
            </Select>
            
            <Button size="lg" className="h-12 gap-2 px-6" onClick={handleSearch}>
              <Search className="h-5 w-5" />
              Search
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span>Popular:</span>
            {["New York", "Los Angeles", "Chicago", "Miami"].map((city) => (
              <button
                key={city}
                onClick={() => {
                  setLocation(city)
                  router.push(`/properties?search=${city}`)
                }}
                className="flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 transition-colors hover:border-primary hover:text-primary"
              >
                {city}
                <ArrowRight className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
