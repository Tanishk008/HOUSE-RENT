import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PropertyDetails } from "@/components/property-details"
import { SimilarProperties } from "@/components/similar-properties"
import { createClient } from "@/lib/supabase/server"

type Params = Promise<{ id: string }>

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: property } = await supabase
    .from("properties")
    .select("title, city, state")
    .eq("id", id)
    .single()

  if (!property) {
    return { title: "Property Not Found | NestFind" }
  }

  return {
    title: `${property.title} | NestFind`,
    description: `Rent this property in ${property.city}, ${property.state}. View details, photos, and amenities.`,
  }
}

export default async function PropertyPage({ params }: { params: Params }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: property } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .single()

  if (!property) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <PropertyDetails property={property} />
        <SimilarProperties
          currentPropertyId={property.id}
          propertyType={property.property_type}
          city={property.city}
        />
      </main>
      <Footer />
    </div>
  )
}
