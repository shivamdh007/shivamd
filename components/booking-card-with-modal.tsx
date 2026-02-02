"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, DollarSign, Heart, Star } from "lucide-react"
import { BookingModal } from "./booking-modal"

interface EquipmentWithBookingProps {
  id: number
  name: string
  category: string
  provider: string
  price: number
  location: string
  image: string
  available: boolean
  rating: number
  reviews: number
}

export function EquipmentCardWithBooking({
  id,
  name,
  category,
  provider,
  price,
  location,
  image,
  available,
  rating,
  reviews,
}: EquipmentWithBookingProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [showBookingModal, setShowBookingModal] = useState(false)

  return (
    <>
      <Card className="border-border overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer h-full flex flex-col">
        <div className="relative h-48 bg-muted overflow-hidden">
          <img
            src={image || "/placeholder.svg?height=192&width=400&query=agricultural-equipment"}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {!available && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-semibold">Not Available</span>
            </div>
          )}
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
            {category}
          </div>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-3 left-3 p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
          </button>
        </div>

        <CardContent className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{name}</h3>

          <div className="space-y-2 mb-4 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{provider}</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold text-foreground">{rating}</span>
                <span className="text-xs text-muted-foreground">({reviews})</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-accent" />
              {location}
            </div>

            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="font-bold text-primary">₹{price}/day</span>
            </div>
          </div>

          <Button
            className="w-full bg-primary hover:bg-primary/90"
            disabled={!available}
            onClick={() => setShowBookingModal(true)}
          >
            {available ? "Book Now" : "Unavailable"}
          </Button>
        </CardContent>
      </Card>

      {showBookingModal && (
        <BookingModal
          equipment={{ id, name, price, provider }}
          onClose={() => setShowBookingModal(false)}
          onBook={(booking) => {
            alert(`Booking confirmed! Total: ₹${booking.totalPrice}`)
            setShowBookingModal(false)
          }}
        />
      )}
    </>
  )
}
