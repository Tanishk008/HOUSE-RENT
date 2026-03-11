import Link from "next/link"
import { ChevronLeft, ChevronRight, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PropertyCard, type Property } from "@/components/property-card"
import { createClient } from "@/lib/supabase/server"

type PropertyGridProps = {
  search?: string
  type?: string
  bedrooms?: string
  minPrice?: string
  maxPrice?: string
  page?: string
}

const ITEMS_PER_PAGE = 9

export async function PropertyGrid({
  search,
  type,
  bedrooms,
  minPrice,
  maxPrice,
  page = "1",
}: PropertyGridProps) {
  const supabase = await createClient()
  const currentPage = Math.max(1, parseInt(page))
  const offset = (currentPage - 1) * ITEMS_PER_PAGE

  let query = supabase.from("properties").select("*", { count: "exact" })

  if (search) {
    query = query.or(
      `city.ilike.%${search}%,address.ilike.%${search}%,title.ilike.%${search}%,state.ilike.%${search}%`
    )
  }

  if (type && type !== "all") {
    query = query.eq("property_type", type)
  }

  if (bedrooms && bedrooms !== "any") {
    query = query.gte("bedrooms", parseInt(bedrooms))
  }

  if (minPrice) {
    query = query.gte("price", parseInt(minPrice))
  }

  if (maxPrice) {
    query = query.lte("price", parseInt(maxPrice))
  }

  const { data: properties, count } = await query
    .order("created_at", { ascending: false })
    .range(offset, offset + ITEMS_PER_PAGE - 1)

  const totalPages = Math.ceil((count || 0) / ITEMS_PER_PAGE)

  const buildPageUrl = (pageNum: number) => {
    const params = new URLSearchParams()
    if (search) params.set("search", search)
    if (type) params.set("type", type)
    if (bedrooms) params.set("bedrooms", bedrooms)
    if (minPrice) params.set("minPrice", minPrice)
    if (maxPrice) params.set("maxPrice", maxPrice)
    params.set("page", pageNum.toString())
    return `/properties?${params.toString()}`
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Home className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No properties found</h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          We couldn&apos;t find any properties matching your criteria. Try adjusting your filters or search terms.
        </p>
        <Button asChild>
          <Link href="/properties">Clear all filters</Link>
        </Button>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {offset + 1}-{Math.min(offset + ITEMS_PER_PAGE, count || 0)} of{" "}
          {count} properties
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property as Property} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled={currentPage === 1}
            asChild={currentPage > 1}
          >
            {currentPage > 1 ? (
              <Link href={buildPageUrl(currentPage - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </Link>
            ) : (
              <span>
                <ChevronLeft className="h-4 w-4" />
              </span>
            )}
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="icon"
                  asChild={currentPage !== pageNum}
                >
                  {currentPage !== pageNum ? (
                    <Link href={buildPageUrl(pageNum)}>{pageNum}</Link>
                  ) : (
                    <span>{pageNum}</span>
                  )}
                </Button>
              )
            })}
          </div>

          <Button
            variant="outline"
            size="icon"
            disabled={currentPage >= totalPages}
            asChild={currentPage < totalPages}
          >
            {currentPage < totalPages ? (
              <Link href={buildPageUrl(currentPage + 1)}>
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <span>
                <ChevronRight className="h-4 w-4" />
              </span>
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
