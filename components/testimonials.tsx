import { Star } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Renter in NYC",
    content: "NestFind made my apartment search so much easier. I found my dream studio in Manhattan within a week! The filters are incredibly helpful.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Renter in LA",
    content: "Great platform with verified listings. The favorites feature helped me compare properties easily. Highly recommend to anyone looking to rent.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Renter in Miami",
    content: "Professional service and beautiful interface. The team was responsive and helped me find exactly what I was looking for in my budget.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">
            What Our Renters Say
          </h2>
          <p className="mt-2 text-muted-foreground">
            Join thousands of satisfied tenants who found their home with us
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
