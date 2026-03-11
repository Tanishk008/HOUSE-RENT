import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SearchFilters } from "@/components/search-filters"
import { PropertyGrid } from "@/components/property-grid"
import { Spinner } from "@/components/ui/spinner"

type SearchParams = Promise<{
  search?: string
  type?: string
  bedrooms?: string
  minPrice?: string
  maxPrice?: string
  page?: string
}>

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="border-b border-border bg-card py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl font-bold mb-2">
              Browse Properties
            </h1>
            <p className="text-muted-foreground mb-6">
              Find your perfect rental from our extensive collection
            </p>
            <Suspense fallback={null}>
              <SearchFilters />
            </Suspense>
          </div>
        </section>

        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-20">
                  <Spinner className="h-8 w-8" />
                </div>
              }
            >
              <PropertyGrid
                search={params.search}
                type={params.type}
                bedrooms={params.bedrooms}
                minPrice={params.minPrice}
                maxPrice={params.maxPrice}
                page={params.page}
              />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
