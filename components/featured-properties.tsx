import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PropertyCard, type Property } from "@/components/property-card"
import { createClient } from "@/lib/supabase/server"

export async function FeaturedProperties() {
  const supabase = await createClient()
  
  const { data: properties } = await supabase
    .from("properties")
    .select("*")
    .eq("is_available", true)
    .order("created_at", { ascending: false })
    .limit(6)

  if (!properties || properties.length === 0) {
    return null
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Featured Properties
            </h2>
            <p className="mt-2 text-muted-foreground">
              Handpicked properties that match your lifestyle
            </p>
          </div>
          <Button variant="outline" asChild className="gap-2">
            <Link href="/properties">
              View all properties
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property as Property} />
          ))}
        </div>
      </div>
    </section>
  )
}
