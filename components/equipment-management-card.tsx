"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2, Eye, EyeOff } from "lucide-react"

interface Equipment {
  id: number
  name: string
  category: string
  price: number
  location: string
  available: boolean
  image: string
  description: string
  bookings: number
  rating: number
}

interface EquipmentManagementCardProps {
  equipment: Equipment
  onDelete: (id: number) => void
  onToggleAvailability: (id: number) => void
}

export function EquipmentManagementCard({ equipment, onDelete, onToggleAvailability }: EquipmentManagementCardProps) {
  return (
    <Card className="border-border overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Image */}
          <div className="w-24 h-24 rounded-lg bg-muted overflow-hidden flex-shrink-0">
            <img
              src={equipment.image || "/placeholder.svg?height=96&width=96&query=equipment"}
              alt={equipment.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <h3 className="font-semibold text-foreground line-clamp-1">{equipment.name}</h3>
                <p className="text-sm text-muted-foreground">{equipment.category}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${
                    equipment.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  }`}
                >
                  {equipment.available ? "Available" : "Unavailable"}
                </span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-1 mb-3">{equipment.description}</p>

            <div className="grid grid-cols-4 gap-4 mb-4 text-sm">
              <div>
                <span className="text-muted-foreground">Price</span>
                <p className="font-semibold text-primary">₹{equipment.price}/day</p>
              </div>
              <div>
                <span className="text-muted-foreground">Location</span>
                <p className="font-semibold text-foreground">{equipment.location}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Bookings</span>
                <p className="font-semibold text-foreground">{equipment.bookings}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Rating</span>
                <p className="font-semibold text-foreground">{equipment.rating}⭐</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => onToggleAvailability(equipment.id)}>
                {equipment.available ? (
                  <>
                    <EyeOff className="w-4 h-4 mr-1" />
                    Mark Unavailable
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-1" />
                    Mark Available
                  </>
                )}
              </Button>
              <Button size="sm" variant="outline">
                <Edit2 className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-destructive hover:text-destructive bg-transparent"
                onClick={() => onDelete(equipment.id)}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
