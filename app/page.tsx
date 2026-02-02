"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Tractor,
  Users,
  BarChart3,
  Leaf,
  ArrowRight,
  Shield,
  Clock,
  DollarSign,
  CheckCircle2,
  Star,
  Truck,
  Wrench,
  Sprout,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { mockUsers, mockEquipment, mockBookings } from "@/lib/mock-data"

export default function Home() {
  const [userRole, setUserRole] = useState<string | null>(null)
  const [stats, setStats] = useState({
    totalFarmers: 0,
    totalEquipment: 0,
    totalBookings: 0,
    avgRating: 4.8,
    totalProviders: 0,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function fetchStats() {
      try {
        // Use mock data instead of Firebase
        const farmers = mockUsers.filter((u) => u.role === "farmer")
        const providers = mockUsers.filter((u) => u.role === "provider")
        const equipment = mockEquipment.length

        const bookings = mockBookings.length

        setStats({
          totalFarmers: farmers.length,
          totalEquipment: equipment,
          totalBookings: bookings,
          avgRating: 4.8,
          totalProviders: providers.length,
        })
        setLoading(false)
      } catch (error) {
        console.error("Error fetching stats:", error)
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center shadow-md">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">AgroRent</span>
          </div>
          <div className="flex gap-3">
            {userRole ? (
              <>
                <Button variant="outline" onClick={() => setUserRole(null)}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" className="hover:bg-accent bg-transparent">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-semibold">
              <Zap className="w-3 h-3 mr-2 inline" />
              {loading ? "Loading..." : `Trusted by ${stats.totalFarmers} Farmers`}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
              Modern Agricultural
              <br />
              <span className="text-primary">Equipment Rental</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto text-balance leading-relaxed">
              Access premium farming equipment on-demand. Save costs, boost productivity, and grow your farm with ease.
            </p>
            <div className="flex gap-4 justify-center flex-wrap mb-12">
              <Link href="/signup?role=farmer">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-lg hover:shadow-xl transition-all"
                >
                  Get Started as Farmer
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/signup?role=provider">
                <Button size="lg" variant="outline" className="gap-2 hover:bg-accent bg-transparent">
                  List Your Equipment
                  <Tractor className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-8 justify-center items-center text-sm text-muted-foreground">
              {!loading && (
                <>
                  {stats.totalFarmers > 0 && (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="font-medium">{stats.totalFarmers} Farmers</span>
                    </div>
                  )}
                  {stats.totalEquipment > 0 && (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="font-medium">{stats.totalEquipment} Equipment</span>
                    </div>
                  )}
                  {stats.avgRating > 0 && (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="font-medium">{stats.avgRating.toFixed(1)} Avg Rating</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Why Choose AgroRent?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to rent, manage, and optimize your agricultural equipment
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: DollarSign,
              title: "Cost Effective",
              description: "Save up to 70% compared to buying new equipment. Pay only for what you use.",
              color: "text-green-600",
            },
            {
              icon: Clock,
              title: "Quick Booking",
              description: "Book equipment in minutes. Get instant confirmation and flexible scheduling.",
              color: "text-blue-600",
            },
            {
              icon: Shield,
              title: "Verified Providers",
              description: "All equipment providers are verified and rated by our community.",
              color: "text-purple-600",
            },
            {
              icon: Truck,
              title: "Delivery Available",
              description: "Many providers offer delivery and pickup services for your convenience.",
              color: "text-orange-600",
            },
            {
              icon: Wrench,
              title: "Well Maintained",
              description: "All equipment is regularly serviced and maintained to ensure reliability.",
              color: "text-red-600",
            },
            {
              icon: BarChart3,
              title: "Track Everything",
              description: "Manage bookings, expenses, and equipment usage from one dashboard.",
              color: "text-indigo-600",
            },
          ].map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card
                key={idx}
                className="border-border hover:shadow-lg transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 group"
              >
                <CardHeader>
                  <div
                    className={`w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-foreground text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="bg-accent/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Browse Equipment Categories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Find the right equipment for every farming need
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Tractors", icon: Tractor },
              { name: "Harvesters", icon: Sprout },
              { name: "Planting Equipment", icon: Leaf },
              { name: "Irrigation Systems", icon: Wrench },
            ].map((category) => {
              const Icon = category.icon
              return (
                <Card
                  key={category.name}
                  className="border-border hover:shadow-lg transition-all duration-300 hover:border-primary/30 cursor-pointer group overflow-hidden"
                >
                  <CardContent className="pt-8 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{category.name}</h3>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { label: "Active Farmers", value: stats.totalFarmers, icon: Users },
            { label: "Equipment Listed", value: stats.totalEquipment, icon: Tractor },
            { label: "Total Bookings", value: stats.totalBookings, icon: CheckCircle2 },
            {
              label: "Average Rating",
              value: stats.avgRating > 0 ? `${stats.avgRating.toFixed(1)}/5` : "N/A",
              icon: Star,
            },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <Card
                key={stat.label}
                className="border-border text-center hover:shadow-md transition-all hover:border-primary/20"
              >
                <CardContent className="pt-8 pb-8">
                  <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-4xl font-bold text-primary mb-2">{loading ? "..." : stat.value || "0"}</div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="bg-accent/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "1",
                title: "Create Account",
                description:
                  "Sign up as a farmer or equipment provider in minutes. Complete your profile and get verified.",
              },
              {
                step: "2",
                title: "Browse & Book",
                description:
                  "Search for equipment in your area, compare prices, and book instantly with flexible dates.",
              },
              {
                step: "3",
                title: "Use & Review",
                description: "Pick up or get delivery, use the equipment, and leave a review to help the community.",
              },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg">
                  {step.step}
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">What Our Users Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Join thousands of satisfied farmers and providers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Rajesh Kumar",
              role: "Farmer, Punjab",
              content:
                "AgroRent has transformed how I manage my farm. I can now access equipment I couldn't afford to buy.",
            },
            {
              name: "Priya Sharma",
              role: "Equipment Provider",
              content:
                "Great platform to monetize my idle equipment. The booking system is smooth and payments are on time.",
            },
            {
              name: "Amit Patel",
              role: "Farmer, Gujarat",
              content: "Quick booking, verified providers, and excellent equipment quality. Highly recommended!",
            },
          ].map((testimonial, idx) => (
            <Card key={idx} className="border-border hover:shadow-md transition-shadow">
              <CardHeader>
                <CardDescription className="text-foreground leading-relaxed text-base mb-4">
                  "{testimonial.content}"
                </CardDescription>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Get Started?</h2>
          <p className="text-xl mb-10 leading-relaxed opacity-90 text-balance">
            Join thousands of farmers and equipment providers using AgroRent to streamline their operations
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="gap-2 shadow-lg hover:shadow-xl transition-all">
                Create Your Account
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground text-lg">AgroRent</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Making agricultural equipment accessible to all farmers across India.
              </p>
              <div className="flex gap-3">
                <Badge variant="secondary" className="text-xs">
                  Trusted
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Verified
                </Badge>
              </div>
            </div>
            {[
              { title: "Product", links: ["Browse Equipment", "How It Works", "Pricing", "Mobile App"] },
              { title: "Company", links: ["About Us", "Blog", "Careers", "Press Kit"] },
              { title: "Support", links: ["Help Center", "Contact Us", "FAQs", "Terms & Privacy"] },
            ].map((col) => (
              <div key={col.title}>
                <h3 className="font-semibold text-foreground mb-4 text-base">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">&copy; 2025 AgroRent. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
