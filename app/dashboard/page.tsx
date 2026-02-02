"use client"

import { useState, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Leaf, Search, LogOut, Menu, X, Filter } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { EquipmentCard } from "@/components/equipment-card"
import { EquipmentFilters, type FilterState } from "@/components/equipment-filters"
import { EmailVerificationBanner } from "@/components/email-verification-banner"
import { mockEquipment } from "@/lib/mock-data"
import { isFirebaseConfigured } from "@/lib/firebase/is-configured"

interface Equipment {
  id: string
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

export default function DashboardPage() {
  const router = useRouter()
  const { logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 5000],
    categories: [],
    availability: null,
    rating: 0,
    location: "",
  })
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        // Try to fetch from Firestore if configured
        if (isFirebaseConfigured()) {
          const { getEquipmentList } = await import("@/lib/firebase/firestore")
          const firestoreEquipment = await getEquipmentList()
          
          if (firestoreEquipment.length > 0) {
            const equipmentList = firestoreEquipment.map((item) => ({
              id: item.id,
              name: item.name,
              category: item.category,
              provider: item.ownerName,
              price: item.pricePerDay,
              location: item.location,
              image: item.image,
              available: item.available,
              rating: item.rating,
              reviews: item.reviewCount,
            })) as Equipment[]
            setEquipment(equipmentList)
            setIsLoading(false)
            return
          }
        }
        
        // Fallback to mock data
        const equipmentList = mockEquipment.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          provider: item.ownerName,
          price: item.pricePerDay,
          location: item.location,
          image: item.image,
          available: item.available,
          rating: item.rating,
          reviews: item.reviewCount,
        })) as Equipment[]
        setEquipment(equipmentList)
      } catch (error) {
        // Fallback to mock data on error
        const equipmentList = mockEquipment.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          provider: item.ownerName,
          price: item.pricePerDay,
          location: item.location,
          image: item.image,
          available: item.available,
          rating: item.rating,
          reviews: item.reviewCount,
        })) as Equipment[]
        setEquipment(equipmentList)
      } finally {
        setIsLoading(false)
      }
    }

    fetchEquipment()
  }, [])

  const handleBooking = (equipmentId: string) => {
    const equipmentItem = equipment.find((e) => e.id === equipmentId)
    alert(`Booking initiated for: ${equipmentItem?.name}`)
  }

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const filteredEquipment = useMemo(() => {
    return equipment.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.provider.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesPrice = item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1]
      const matchesCategory = filters.categories.length === 0 || filters.categories.includes(item.category)
      const matchesAvailability = filters.availability === null || item.available === filters.availability
      const matchesRating = item.rating >= filters.rating
      const matchesLocation =
        filters.location === "" || item.location.toLowerCase().includes(filters.location.toLowerCase())

      return matchesSearch && matchesPrice && matchesCategory && matchesAvailability && matchesRating && matchesLocation
    })
  }, [searchQuery, filters, equipment])

  return (
    <div className="min-h-screen bg-background">
      <EmailVerificationBanner />
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-muted rounded-lg">
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">AgroRent</span>
            </Link>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="flex">
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static left-0 top-16 lg:top-0 w-64 h-[calc(100vh-4rem)] lg:h-screen border-r border-border bg-card transition-transform duration-300 z-30 overflow-y-auto`}
        >
          <nav className="p-6 space-y-2">
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Menu</h3>
              <div className="space-y-2">
                <Link href="/dashboard">
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
                    <Leaf className="w-4 h-4 mr-3" />
                    Browse Equipment
                  </Button>
                </Link>
                <Link href="/dashboard/bookings">
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    My Bookings
                  </Button>
                </Link>
                <Link href="/dashboard/profile">
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    Profile
                  </Button>
                </Link>
              </div>
            </div>
          </nav>

          <div className="hidden lg:block px-6 pb-6">
            <EquipmentFilters onFilterChange={setFilters} />
          </div>
        </aside>

        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Browse Equipment</h1>
              <p className="text-muted-foreground">Find and book the perfect agricultural equipment for your farm</p>
            </div>

            <div className="mb-8 flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by equipment name, provider, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="lg:hidden p-3 border border-border rounded-lg hover:bg-muted transition-colors"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>

            {filtersOpen && (
              <div className="mb-8 lg:hidden">
                <EquipmentFilters onFilterChange={setFilters} onClose={() => setFiltersOpen(false)} />
              </div>
            )}

            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {isLoading ? "Loading..." : `Showing ${filteredEquipment.length} of ${equipment.length} equipment`}
              </p>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent mb-4"></div>
                <p className="text-muted-foreground">Loading equipment...</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEquipment.map((item) => (
                  <EquipmentCard key={item.id} {...item} onBook={handleBooking} />
                ))}
              </div>
            )}

            {!isLoading && filteredEquipment.length === 0 && (
              <div className="text-center py-12">
                <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground mb-4">
                  {equipment.length === 0 ? "No equipment available yet" : "No equipment found matching your filters"}
                </p>
                {equipment.length > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("")
                      setFilters({
                        priceRange: [0, 5000],
                        categories: [],
                        availability: null,
                        rating: 0,
                        location: "",
                      })
                    }}
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
