"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, Bed, Bath, Square, MapPin } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export type Property = {
  id: string
  title: string
  description: string
  price: number
  bedrooms: number
  bathrooms: number
  area_sqft: number | null
  property_type: string
  address: string
  city: string
  state: string
  zip_code: string
  images: string[]
  amenities: string[]
  is_available: boolean
  created_at: string
}

type PropertyCardProps = {
  property: Property
  showFavoriteButton?: boolean
}

export function PropertyCard({ property, showFavoriteButton = true }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const checkFavorite = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
        const { data } = await supabase
          .from("favorites")
          .select("id")
          .eq("user_id", user.id)
          .eq("property_id", property.id)
          .single()
        setIsFavorited(!!data)
      }
    }
    checkFavorite()
  }, [property.id, supabase])

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!userId) {
      toast.error("Please sign in to save favorites")
      return
    }

    setIsLoading(true)
    try {
      if (isFavorited) {
        await supabase
          .from("favorites")
          .delete()
          .eq("user_id", userId)
          .eq("property_id", property.id)
        setIsFavorited(false)
        toast.success("Removed from favorites")
      } else {
        await supabase
          .from("favorites")
          .insert({ user_id: userId, property_id: property.id })
        setIsFavorited(true)
        toast.success("Added to favorites")
      }
    } catch {
      toast.error("Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Link href={`/properties/${property.id}`}>
      <Card className="group overflow-hidden border-border transition-all duration-300 hover:shadow-lg hover:border-primary/20">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {property.images && property.images.length > 0 ? (
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-muted">
              <div className="text-muted-foreground text-sm">No image</div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {showFavoriteButton && (
            <Button
              variant="ghost"
              size="icon"
              className={`absolute right-3 top-3 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background ${
                isFavorited ? "text-red-500" : "text-muted-foreground"
              }`}
              onClick={toggleFavorite}
              disabled={isLoading}
            >
              <Heart className={`h-5 w-5 ${isFavorited ? "fill-current" : ""}`} />
            </Button>
          )}

          <div className="absolute bottom-3 left-3 flex gap-2">
            <Badge className="bg-primary text-primary-foreground">
              {property.property_type}
            </Badge>
            {property.is_available ? (
              <Badge className="bg-accent text-accent-foreground">Available</Badge>
            ) : (
              <Badge variant="secondary">Rented</Badge>
            )}
          </div>
        </div>

        <CardContent className="p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="font-semibold text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <p className="font-bold text-primary text-lg whitespace-nowrap">
              {formatPrice(property.price)}
              <span className="text-sm font-normal text-muted-foreground">/mo</span>
            </p>
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="line-clamp-1">
              {property.city}, {property.state}
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms} bed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms} bath</span>
            </div>
            {property.area_sqft && (
              <div className="flex items-center gap-1.5">
                <Square className="h-4 w-4" />
                <span>{property.area_sqft.toLocaleString()} sqft</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
