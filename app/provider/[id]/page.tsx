"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, MapPin, Phone, Mail, Star, Award, MessageSquare } from "lucide-react"
import Link from "next/link"

interface ProviderProfile {
  id: string
  name: string
  email: string
  phone: string
  location: string
  joinDate: string
  rating: number
  reviews: number
  totalEquipment: number
  bio: string
  avatar: string
  equipment: Array<{
    id: number
    name: string
    category: string
    price: number
  }>
}

export default function ProviderProfilePage({ params }: { params: { id: string } }) {
  const [provider] = useState<ProviderProfile>({
    id: params.id,
    name: "Green Fields Farm",
    email: "contact@greenfields.com",
    phone: "+91 98765 43210",
    location: "Mumbai, Maharashtra",
    joinDate: "2025-02-20",
    rating: 4.8,
    reviews: 45,
    totalEquipment: 8,
    bio: "Trusted equipment provider with 10+ years of experience. We offer high-quality agricultural equipment for rent at competitive prices.",
    avatar: "/provider-avatar.jpg",
    equipment: [
      { id: 1, name: "Tractor - John Deere 5050D", category: "Tractors", price: 2500 },
      { id: 2, name: "Harvester Machine - CLAAS", category: "Harvesters", price: 3500 },
      { id: 3, name: "Plough Set - Heavy Duty", category: "Ploughs", price: 800 },
    ],
  })

  const reviews = [
    {
      id: 1,
      reviewer: "Rajesh Kumar",
      rating: 5,
      comment: "Excellent equipment quality and very professional service!",
      date: "2025-10-15",
    },
    {
      id: 2,
      reviewer: "Priya Singh",
      rating: 5,
      comment: "Great experience! Equipment was in perfect condition.",
      date: "2025-09-20",
    },
    {
      id: 3,
      reviewer: "Amit Patel",
      rating: 4,
      comment: "Good service, would rent again.",
      date: "2025-08-10",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">AgroRent</span>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Provider Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <img
              src={provider.avatar || "/placeholder.svg"}
              alt={provider.name}
              className="w-32 h-32 rounded-lg bg-muted object-cover"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">{provider.name}</h1>
              <p className="text-muted-foreground mb-4">{provider.bio}</p>

              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-foreground">{provider.rating}</span>
                  <span className="text-sm text-muted-foreground">({provider.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-foreground">{provider.totalEquipment} Equipment</span>
                </div>
              </div>

              <Button className="bg-primary hover:bg-primary/90">
                <MessageSquare className="w-4 h-4 mr-2" />
                Contact Provider
              </Button>
            </div>
          </div>

          {/* Contact Info */}
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-semibold text-foreground">{provider.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-semibold text-foreground">{provider.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-semibold text-foreground">{provider.location}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Member Since</p>
                  <p className="text-sm font-semibold text-foreground">{provider.joinDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Equipment Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Available Equipment</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {provider.equipment.map((eq) => (
              <Card key={eq.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="bg-muted h-32 rounded-lg mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{eq.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{eq.category}</p>
                  <p className="text-lg font-bold text-primary mb-4">₹{eq.price}/day</p>
                  <Link href="/dashboard">
                    <Button className="w-full bg-primary hover:bg-primary/90">Book Now</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Customer Reviews</h2>
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground">{review.reviewer}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
