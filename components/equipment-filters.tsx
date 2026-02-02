"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { X } from "lucide-react"

interface EquipmentFiltersProps {
  onFilterChange: (filters: FilterState) => void
  onClose?: () => void
}

export interface FilterState {
  priceRange: [number, number]
  categories: string[]
  availability: boolean | null
  rating: number
  location: string
}

const CATEGORIES = ["Tractors", "Harvesters", "Ploughs", "Pumps", "Tillers", "Sprayers"]

export function EquipmentFilters({ onFilterChange, onClose }: EquipmentFiltersProps) {
  const [filters, setFilters] = React.useState<FilterState>({
    priceRange: [0, 5000],
    categories: [],
    availability: null,
    rating: 0,
    location: "",
  })

  const handlePriceChange = (value: number[]) => {
    const newFilters = { ...filters, priceRange: [value[0], value[1]] as [number, number] }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category]
    const newFilters = { ...filters, categories: newCategories }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleAvailabilityChange = (value: boolean | null) => {
    const newFilters = { ...filters, availability: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleRatingChange = (value: number) => {
    const newFilters = { ...filters, rating: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFilters = { ...filters, location: e.target.value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleReset = () => {
    const defaultFilters: FilterState = {
      priceRange: [0, 5000],
      categories: [],
      availability: null,
      rating: 0,
      location: "",
    }
    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg">Filters</CardTitle>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 hover:bg-muted rounded">
            <X className="w-4 h-4" />
          </button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Price Range</Label>
          <Slider
            value={[filters.priceRange[0], filters.priceRange[1]]}
            onValueChange={handlePriceChange}
            min={0}
            max={5000}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>₹{filters.priceRange[0]}</span>
            <span>₹{filters.priceRange[1]}</span>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Equipment Type</Label>
          <div className="space-y-2">
            {CATEGORIES.map((category) => (
              <label key={category} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  className="w-4 h-4 rounded border-border"
                />
                <span className="text-sm text-foreground">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Availability</Label>
          <div className="space-y-2">
            {[
              { label: "Available Now", value: true },
              { label: "All Equipment", value: null },
            ].map((option) => (
              <label key={String(option.value)} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="availability"
                  checked={filters.availability === option.value}
                  onChange={() => handleAvailabilityChange(option.value)}
                  className="w-4 h-4 rounded-full border-border"
                />
                <span className="text-sm text-foreground">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Minimum Rating */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Minimum Rating</Label>
          <div className="flex gap-2">
            {[0, 3, 4, 4.5].map((rating) => (
              <button
                key={rating}
                onClick={() => handleRatingChange(rating)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  filters.rating === rating
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {rating === 0 ? "All" : `${rating}⭐`}
              </button>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="space-y-3">
          <Label htmlFor="location" className="text-sm font-semibold">
            Location
          </Label>
          <Input
            id="location"
            placeholder="City or region..."
            value={filters.location}
            onChange={handleLocationChange}
            className="h-9"
          />
        </div>

        {/* Reset Button */}
        <Button variant="outline" className="w-full bg-transparent" onClick={handleReset}>
          Reset Filters
        </Button>
      </CardContent>
    </Card>
  )
}
