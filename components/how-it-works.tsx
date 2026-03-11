import { Search, Heart, Key } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Search Properties",
    description: "Browse through thousands of verified rental listings with detailed filters to find your ideal home.",
  },
  {
    icon: Heart,
    title: "Save Favorites",
    description: "Create an account and save properties you love. Compare them later and make informed decisions.",
  },
  {
    icon: Key,
    title: "Move In",
    description: "Contact property owners directly, schedule viewings, and complete your rental agreement hassle-free.",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-secondary/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-2 text-muted-foreground">
            Finding your dream home is just three simple steps away
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-border md:block" />
              )}
              <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <step.icon className="h-7 w-7" />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
