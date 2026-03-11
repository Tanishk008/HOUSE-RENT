"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  HelpCircle,
  Home,
  FileText,
  Shield,
  Search,
  ArrowRight
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

const faqs = [
  {
    question: "How do I schedule a property viewing?",
    answer: "You can schedule a viewing by clicking the 'Schedule Tour' button on any property page, or contact us directly through this form.",
    category: "viewing"
  },
  {
    question: "What documents do I need to rent a property?",
    answer: "Typically you'll need a valid ID, proof of income, employment verification, and references from previous landlords.",
    category: "documents"
  },
  {
    question: "How can I save properties I'm interested in?",
    answer: "Create an account and click the heart icon on any property to add it to your favorites list.",
    category: "features"
  },
  {
    question: "What is the application process?",
    answer: "After finding a property you like, submit an application through the property page. The landlord will review and contact you within 2-3 business days.",
    category: "application"
  },
  {
    question: "Are utilities included in the rent?",
    answer: "This varies by property. Check the property details or contact the landlord directly for specific utility information.",
    category: "pricing"
  },
  {
    question: "How do I report an issue with a property listing?",
    answer: "Use the contact form below or email us at support@nestfind.com with the property details and description of the issue.",
    category: "support"
  },
]

const quickLinks = [
  { icon: Home, label: "Browse Properties", href: "/properties", description: "Find your perfect home" },
  { icon: FileText, label: "Application Guide", href: "#", description: "Step-by-step rental process" },
  { icon: Shield, label: "Privacy Policy", href: "#", description: "How we protect your data" },
  { icon: HelpCircle, label: "Help Center", href: "#", description: "Common questions answered" },
]

export default function ContactPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast.success("Message sent successfully! We'll get back to you within 24 hours.")
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
    setIsSubmitting(false)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight md:text-5xl text-balance">
                How Can We Help You?
              </h1>
              <p className="mt-4 text-lg text-muted-foreground text-pretty">
                Have questions about renting or need assistance? We're here to help you find your perfect home.
              </p>

              {/* Search Bar */}
              <div className="mt-8 relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search for answers... (e.g., 'schedule viewing', 'documents needed')"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-14 pl-12 pr-4 text-base rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Search Suggestions / FAQs */}
        {searchQuery && (
          <section className="border-b border-border bg-card py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-lg font-semibold mb-4">
                {filteredFaqs.length > 0 ? `Found ${filteredFaqs.length} result${filteredFaqs.length > 1 ? 's' : ''}` : 'No results found'}
              </h2>
              {filteredFaqs.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredFaqs.map((faq, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-start gap-2">
                          <HelpCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          {faq.question}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{faq.answer}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No matching questions found. Please try different keywords or contact us directly below.
                </p>
              )}
            </div>
          </section>
        )}

        {/* Quick Links */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-center mb-8">Quick Links</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  <Card className="h-full hover:shadow-md hover:border-primary/50 transition-all group">
                    <CardContent className="pt-6">
                      <link.icon className="h-10 w-10 text-primary mb-4" />
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {link.label}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">{link.description}</p>
                      <ArrowRight className="h-4 w-4 mt-3 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-12 md:py-16 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-semibold mb-2">Send Us a Message</h2>
                <p className="text-muted-foreground mb-6">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email Address <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">
                        Subject <span className="text-destructive">*</span>
                      </label>
                      <Select
                        value={formData.subject}
                        onValueChange={(value) => setFormData({ ...formData, subject: value })}
                        required
                      >
                        <SelectTrigger id="subject">
                          <SelectValue placeholder="Select a topic" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="viewing">Schedule a Viewing</SelectItem>
                          <SelectItem value="application">Application Help</SelectItem>
                          <SelectItem value="technical">Technical Support</SelectItem>
                          <SelectItem value="feedback">Feedback</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                      id="message"
                      placeholder="How can we help you today?"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>Sending...</>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Contact Information</h2>
                  <p className="text-muted-foreground mb-6">
                    Prefer to reach out directly? Here's how you can contact us.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardContent className="flex items-start gap-4 pt-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Email Us</h3>
                        <p className="text-sm text-muted-foreground mt-1">For general inquiries and support</p>
                        <a href="mailto:support@nestfind.com" className="text-primary hover:underline mt-2 inline-block">
                          support@nestfind.com
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="flex items-start gap-4 pt-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Call Us</h3>
                        <p className="text-sm text-muted-foreground mt-1">Mon-Fri from 9am to 6pm EST</p>
                        <a href="tel:+1-555-123-4567" className="text-primary hover:underline mt-2 inline-block">
                          +1 (555) 123-4567
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="flex items-start gap-4 pt-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Visit Us</h3>
                        <p className="text-sm text-muted-foreground mt-1">Our headquarters location</p>
                        <p className="mt-2">
                          123 Real Estate Ave, Suite 500<br />
                          New York, NY 10001
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="flex items-start gap-4 pt-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Business Hours</h3>
                        <p className="text-sm text-muted-foreground mt-1">When we're available</p>
                        <div className="mt-2 space-y-1 text-sm">
                          <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                          <p>Saturday: 10:00 AM - 4:00 PM</p>
                          <p>Sunday: Closed</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="pt-6">
                    <MessageSquare className="h-8 w-8 mb-3" />
                    <h3 className="font-semibold text-lg">Need Immediate Help?</h3>
                    <p className="text-primary-foreground/80 mt-2 text-sm">
                      Our support team typically responds within 2 hours during business hours.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
              <p className="text-muted-foreground mt-2">Quick answers to common questions</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{faq.answer}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
