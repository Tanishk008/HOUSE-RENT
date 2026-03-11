import { PropertyCard, type Property } from "@/components/property-card"
import { createClient } from "@/lib/supabase/server"

type SimilarPropertiesProps = {
  currentPropertyId: string
  propertyType: string
  city: string
}

export async function SimilarProperties({
  currentPropertyId,
  propertyType,
  city,
}: SimilarPropertiesProps) {
  const supabase = await createClient()

  const { data: properties } = await supabase
    .from("properties")
    .select("*")
    .neq("id", currentPropertyId)
    .or(`property_type.eq.${propertyType},city.eq.${city}`)
    .eq("is_available", true)
    .limit(3)

  if (!properties || properties.length === 0) {
    return null
  }

  return (
    <section className="border-t border-border bg-secondary/20 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-bold mb-6">
          Similar Properties
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property as Property} />
          ))}
        </div>
      </div>
    </section>
  )
}
