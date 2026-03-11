"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import {
  ArrowLeft,
  Bed,
  Bath,
  Square,
  MapPin,
  Heart,
  Share2,
  Calendar,
  Check,
  Phone,
  Mail,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { ContactModal } from "@/components/contact-modal"
import type { Property } from "@/components/property-card"

type PropertyDetailsProps = {
  property: Property
}

export function PropertyDetails({ property }: PropertyDetailsProps) {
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

  const toggleFavorite = async () => {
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

  const handleShare = async () => {
    try {
      await navigator.share({
        title: property.title,
        text: `Check out this property: ${property.title}`,
        url: window.location.href,
      })
    } catch {
      await navigator.clipboard.writeText(window.location.href)
      toast.success("Link copied to clipboard")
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button variant="ghost" asChild className="gap-2 -ml-2 mb-4">
          <Link href="/properties">
            <ArrowLeft className="h-4 w-4" />
            Back to properties
          </Link>
        </Button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold sm:text-4xl">
              {property.title}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>
                {property.address}, {property.city}, {property.state}{" "}
                {property.zip_code}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
            </Button>
            <Button
              variant={isFavorited ? "default" : "outline"}
              size="icon"
              onClick={toggleFavorite}
              disabled={isLoading}
            >
              <Heart className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`} />
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
            {property.images && property.images.length > 0 ? (
              <Image
                src={property.images[0]}
                alt={property.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-muted-foreground">No image available</div>
              </div>
            )}
            <div className="absolute left-4 top-4 flex gap-2">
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

          <div className="grid grid-cols-3 gap-4">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Bed className="mx-auto h-6 w-6 text-primary mb-2" />
                <p className="text-2xl font-bold">{property.bedrooms}</p>
                <p className="text-sm text-muted-foreground">Bedrooms</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Bath className="mx-auto h-6 w-6 text-primary mb-2" />
                <p className="text-2xl font-bold">{property.bathrooms}</p>
                <p className="text-sm text-muted-foreground">Bathrooms</p>
              </CardContent>
            </Card>
            {property.area_sqft && (
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Square className="mx-auto h-6 w-6 text-primary mb-2" />
                  <p className="text-2xl font-bold">{property.area_sqft.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Sq Ft</p>
                </CardContent>
              </Card>
            )}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>About This Property</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </CardContent>
          </Card>

          {property.amenities && property.amenities.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-accent" />
                      <span className="text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <div className="flex items-baseline justify-between">
                <CardTitle className="text-3xl text-primary">
                  {formatPrice(property.price)}
                  <span className="text-lg font-normal text-muted-foreground">
                    /month
                  </span>
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>
                  Listed on{" "}
                  {new Date(property.created_at).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>

              <Separator />

              <div className="space-y-3">
                <ContactModal
                  propertyTitle={property.title}
                  type="phone"
                  trigger={
                    <Button className="w-full gap-2" size="lg">
                      <Phone className="h-4 w-4" />
                      Contact Property
                    </Button>
                  }
                />
                <ContactModal
                  propertyTitle={property.title}
                  type="message"
                  trigger={
                    <Button variant="outline" className="w-full gap-2" size="lg">
                      <Mail className="h-4 w-4" />
                      Send Message
                    </Button>
                  }
                />
                <Button
                  variant="secondary"
                  className="w-full gap-2"
                  size="lg"
                  onClick={toggleFavorite}
                  disabled={isLoading}
                >
                  <Heart className={`h-4 w-4 ${isFavorited ? "fill-current text-red-500" : ""}`} />
                  {isFavorited ? "Saved to Favorites" : "Save to Favorites"}
                </Button>
              </div>

              <Separator />

              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm text-muted-foreground text-center">
                  Interested in this property? Sign up for alerts when similar listings become available.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
