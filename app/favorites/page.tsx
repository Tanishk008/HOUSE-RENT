import { redirect } from "next/navigation"
import Link from "next/link"
import { Heart, ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PropertyCard, type Property } from "@/components/property-card"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata = {
  title: "My Favorites | NestFind",
  description: "View and manage your saved properties on NestFind.",
}

export default async function FavoritesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: favorites } = await supabase
    .from("favorites")
    .select(`
      id,
      property:properties (*)
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const properties = favorites
    ?.map((fav) => fav.property)
    .filter(Boolean) as Property[] | undefined

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold">My Favorites</h1>
            <p className="mt-2 text-muted-foreground">
              Properties you&apos;ve saved for later
            </p>
          </div>

          {!properties || properties.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Heart className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Start exploring properties and save the ones you love by clicking the heart icon.
              </p>
              <Button asChild className="gap-2">
                <Link href="/properties">
                  Browse Properties
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <p className="mb-6 text-sm text-muted-foreground">
                {properties.length} saved {properties.length === 1 ? "property" : "properties"}
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    showFavoriteButton={true}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
