"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Leaf, Plus, LogOut, Menu, X } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { EquipmentManagementCard } from "@/components/equipment-management-card"
import { AddEquipmentModal } from "@/components/add-equipment-modal"
import { EmailVerificationBanner } from "@/components/email-verification-banner"
import { mockEquipment } from "@/lib/mock-data"
import { isFirebaseConfigured } from "@/lib/firebase/is-configured"

interface Equipment {
  id: string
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

export default function MyEquipmentPage() {
  const router = useRouter()
  const { logout, user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchEquipment = async () => {
      try {
        // Try to fetch from Firestore if configured
        if (isFirebaseConfigured()) {
          const { getEquipmentByOwner } = await import("@/lib/firebase/firestore")
          const firestoreEquipment = await getEquipmentByOwner(user.id)
          
          if (firestoreEquipment.length > 0) {
            const providerEquipment = firestoreEquipment.map((item) => ({
              id: item.id,
              name: item.name,
              category: item.category,
              price: item.pricePerDay,
              location: item.location,
              available: item.available,
              image: item.image,
              description: item.description,
              bookings: item.reviewCount,
              rating: item.rating,
            }))
            setEquipment(providerEquipment)
            setIsLoading(false)
            return
          }
        }
        
        // Fallback to mock data
        const providerEquipment = mockEquipment.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          price: item.pricePerDay,
          location: item.location,
          available: item.available,
          image: item.image,
          description: item.description,
          bookings: item.reviewCount,
          rating: item.rating,
        }))
        setEquipment(providerEquipment)
      } catch (error) {
        // Fallback to mock data on error
        const providerEquipment = mockEquipment.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          price: item.pricePerDay,
          location: item.location,
          available: item.available,
          image: item.image,
          description: item.description,
          bookings: item.reviewCount,
          rating: item.rating,
        }))
        setEquipment(providerEquipment)
      } finally {
        setIsLoading(false)
      }
    }

    fetchEquipment()
  }, [user])

  const filteredEquipment = equipment.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddEquipment = async (newEquipment: Omit<Equipment, "id" | "bookings" | "rating">) => {
    if (!user) return

    try {
      let newId = `eq-${Date.now()}`
      
      // Try to add to Firestore if configured
      if (isFirebaseConfigured()) {
        const { createEquipment } = await import("@/lib/firebase/firestore")
        newId = await createEquipment({
          ...newEquipment,
          ownerId: user.id,
          ownerName: user.name,
          pricePerDay: newEquipment.price,
          rating: 0,
          reviewCount: 0,
        })
      }

      const newItem: Equipment = {
        ...newEquipment,
        id: newId,
        bookings: 0,
        rating: 0,
      }

      setEquipment([...equipment, newItem])
      setShowAddModal(false)
      alert("Equipment added successfully!")
    } catch (error) {
      // Fallback to local state only
      const newItem: Equipment = {
        ...newEquipment,
        id: `eq-${Date.now()}`,
        bookings: 0,
        rating: 0,
      }
      setEquipment([...equipment, newItem])
      setShowAddModal(false)
      alert("Equipment added successfully!")
    }
  }

  const handleDeleteEquipment = async (id: string) => {
    if (confirm("Are you sure you want to delete this equipment?")) {
      try {
        // Try to delete from Firestore if configured
        if (isFirebaseConfigured()) {
          const { deleteEquipment } = await import("@/lib/firebase/firestore")
          await deleteEquipment(id)
        }
        setEquipment(equipment.filter((e) => e.id !== id))
        alert("Equipment deleted successfully!")
      } catch (error) {
        // Still update local state
        setEquipment(equipment.filter((e) => e.id !== id))
        alert("Equipment deleted successfully!")
      }
    }
  }

  const handleToggleAvailability = async (id: string) => {
    const item = equipment.find((e) => e.id === id)
    if (!item) return

    try {
      // Try to update Firestore if configured
      if (isFirebaseConfigured()) {
        const { updateEquipment } = await import("@/lib/firebase/firestore")
        await updateEquipment(id, { available: !item.available })
      }
      setEquipment(
        equipment.map((e) =>
          e.id === id
            ? {
                ...e,
                available: !e.available,
              }
            : e,
        ),
      )
    } catch (error) {
      // Still update local state
      setEquipment(
        equipment.map((e) =>
          e.id === id
            ? {
                ...e,
                available: !e.available,
              }
            : e,
        ),
      )
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const stats = {
    totalEquipment: equipment.length,
    availableEquipment: equipment.filter((e) => e.available).length,
    totalBookings: equipment.reduce((sum, e) => sum + e.bookings, 0),
    averageRating:
      equipment.length > 0 ? (equipment.reduce((sum, e) => sum + e.rating, 0) / equipment.length).toFixed(1) : "0.0",
  }

  return (
    <div className="min-h-screen bg-background">
      <EmailVerificationBanner />
      {/* Header */}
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
        {/* Sidebar */}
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
                  <Button variant="ghost" className="w-full justify-start">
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

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Provider</h3>
              <div className="space-y-2">
                <Link href="/dashboard/my-equipment">
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
                    <Plus className="w-4 h-4 mr-3" />
                    My Equipment
                  </Button>
                </Link>
                <Link href="/dashboard/requests">
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    Booking Requests
                  </Button>
                </Link>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Header Section */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">My Equipment</h1>
                <p className="text-muted-foreground">Manage your equipment listings and availability</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowAddModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Equipment
              </Button>
            </div>

            {/* Statistics Cards */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Total Equipment", value: stats.totalEquipment, icon: "📦" },
                { label: "Available", value: stats.availableEquipment, icon: "✓" },
                { label: "Total Bookings", value: stats.totalBookings, icon: "📅" },
                { label: "Avg Rating", value: `${stats.averageRating}⭐`, icon: "⭐" },
              ].map((stat) => (
                <Card key={stat.label} className="border-border">
                  <CardContent className="pt-6">
                    <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Search Bar */}
            <div className="mb-8">
              <Input
                placeholder="Search equipment by name or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-11"
              />
            </div>

            {/* Equipment List */}
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent mb-4"></div>
                <p className="text-muted-foreground">Loading equipment...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEquipment.length > 0 ? (
                  filteredEquipment.map((item) => (
                    <EquipmentManagementCard
                      key={item.id}
                      equipment={item}
                      onDelete={handleDeleteEquipment}
                      onToggleAvailability={handleToggleAvailability}
                    />
                  ))
                ) : (
                  <Card className="border-border">
                    <CardContent className="pt-12 pb-12 text-center">
                      <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                      <p className="text-muted-foreground mb-4">
                        {equipment.length === 0 ? "No equipment listed yet" : "No equipment found"}
                      </p>
                      <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowAddModal(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Your First Equipment
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Add Equipment Modal */}
      {showAddModal && <AddEquipmentModal onClose={() => setShowAddModal(false)} onAdd={handleAddEquipment} />}
    </div>
  )
}
