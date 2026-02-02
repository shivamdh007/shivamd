"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, LogOut, Menu, X, Calendar, MapPin, DollarSign, Download, MessageSquare } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { mockBookings } from "@/lib/mock-data"

interface Booking {
  id: string
  equipmentName: string
  provider: string
  startDate: string
  endDate: string
  totalDays: number
  totalPrice: number
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled"
  bookingDate: string
  location: string
}

export default function BookingsPage() {
  const router = useRouter()
  const { logout, user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    // Use mock bookings data
    const userBookings = mockBookings.map((booking) => ({
      id: booking.id,
      equipmentName: booking.equipmentName,
      provider: booking.provider,
      startDate: booking.startDate,
      endDate: booking.endDate,
      totalDays: booking.totalDays,
      totalPrice: booking.totalPrice,
      status: booking.status,
      bookingDate: booking.bookingDate,
      location: booking.location,
    }))

    console.log("[v0] Loaded", userBookings.length, "bookings from mock data")
    setBookings(userBookings)
    setIsLoading(false)
  }, [user])

  const handleCancelBooking = async (id: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      // Mock cancellation
      setBookings(bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b)))
      alert("Booking cancelled successfully.")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-muted text-foreground"
    }
  }

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    active: bookings.filter((b) => b.status === "active" || b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
  }

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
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
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    Browse Equipment
                  </Button>
                </Link>
                <Link href="/dashboard/bookings">
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
                    <Calendar className="w-4 h-4 mr-3" />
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
        </aside>

        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">My Bookings</h1>
              <p className="text-muted-foreground">View and manage all your equipment bookings</p>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Total Bookings", value: stats.total },
                { label: "Pending", value: stats.pending },
                { label: "Active", value: stats.active },
                { label: "Completed", value: stats.completed },
              ].map((stat) => (
                <Card key={stat.label} className="border-border">
                  <CardContent className="pt-6">
                    <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent mb-4"></div>
                <p className="text-muted-foreground">Loading bookings...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="border-border overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="grid md:grid-cols-2 gap-6 mb-4">
                        <div>
                          <h3 className="font-semibold text-foreground mb-3">{booking.equipmentName}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground">Provider:</span>
                              <span className="text-foreground">{booking.provider}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-accent" />
                              <span className="text-foreground">{booking.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-accent" />
                              <span className="text-foreground">
                                {booking.startDate} to {booking.endDate}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground">Duration:</span>
                              <span className="text-foreground">{booking.totalDays} days</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="mb-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-muted-foreground">Booking Status</span>
                              <span
                                className={`px-3 py-1 rounded text-xs font-semibold capitalize ${getStatusColor(booking.status)}`}
                              >
                                {booking.status}
                              </span>
                            </div>
                            <div className="bg-primary/10 p-3 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <DollarSign className="w-4 h-4 text-primary" />
                                <span className="text-sm text-muted-foreground">Total Price</span>
                              </div>
                              <p className="text-2xl font-bold text-primary">₹{booking.totalPrice}</p>
                            </div>
                          </div>

                          <div className="text-xs text-muted-foreground">Booked on {booking.bookingDate}</div>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-4 border-t border-border">
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <Download className="w-4 h-4 mr-1" />
                          Invoice
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Contact
                        </Button>
                        {booking.status === "pending" || booking.status === "confirmed" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 text-destructive hover:text-destructive bg-transparent"
                            onClick={() => handleCancelBooking(booking.id)}
                          >
                            Cancel
                          </Button>
                        ) : null}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!isLoading && bookings.length === 0 && (
              <Card className="border-border">
                <CardContent className="pt-12 pb-12 text-center">
                  <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground mb-4">No bookings yet</p>
                  <Link href="/dashboard">
                    <Button className="bg-primary hover:bg-primary/90">Browse Equipment</Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
