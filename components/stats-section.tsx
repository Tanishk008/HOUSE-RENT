import { Building2, Users, MapPin, Award } from "lucide-react"

const stats = [
  {
    icon: Building2,
    value: "10,000+",
    label: "Properties Listed",
  },
  {
    icon: Users,
    value: "50,000+",
    label: "Happy Tenants",
  },
  {
    icon: MapPin,
    value: "500+",
    label: "Cities Covered",
  },
  {
    icon: Award,
    value: "99%",
    label: "Satisfaction Rate",
  },
]

export function StatsSection() {
  return (
    <section className="border-y border-border bg-card py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="text-2xl font-bold sm:text-3xl">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
