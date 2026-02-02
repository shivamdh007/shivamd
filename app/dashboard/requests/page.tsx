"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, LogOut, Menu, X, Check, XIcon } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

interface BookingRequest {
  id: number
  farmerName: string
  equipment: string
  startDate: string
  endDate: string
  days: number
  totalPrice: number
  status: "pending" | "approved" | "rejected"
  farmerRating: number
}

export default function BookingRequestsPage() {
  const router = useRouter()
  const { logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [requests, setRequests] = useState<BookingRequest[]>([
    {
      id: 1,
      farmerName: "Rajesh Kumar",
      equipment: "Tractor - John Deere 5050D",
      startDate: "2025-10-25",
      endDate: "2025-10-30",
      days: 5,
      totalPrice: 12500,
      status: "pending",
      farmerRating: 4.8,
    },
    {
      id: 2,
      farmerName: "Priya Singh",
      equipment: "Harvester Machine - CLAAS",
      startDate: "2025-10-28",
      endDate: "2025-11-02",
      days: 5,
      totalPrice: 17500,
      status: "pending",
      farmerRating: 4.6,
    },
    {
      id: 3,
      farmerName: "Amit Patel",
      equipment: "Irrigation Pump - 5HP",
      startDate: "2025-10-20",
      endDate: "2025-10-25",
      days: 5,
      totalPrice: 6000,
      status: "approved",
      farmerRating: 4.5,
    },
  ])

  const handleApprove = (id: number) => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, status: "approved" as const } : r)))
  }

  const handleReject = (id: number) => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, status: "rejected" as const } : r)))
  }

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const pendingRequests = requests.filter((r) => r.status === "pending")
  const approvedRequests = requests.filter((r) => r.status === "approved")
  const rejectedRequests = requests.filter((r) => r.status === "rejected")

  return (
    <div className="min-h-screen bg-background">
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
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    My Equipment
                  </Button>
                </Link>
                <Link href="/dashboard/requests">
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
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
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Booking Requests</h1>
              <p className="text-muted-foreground">Review and manage booking requests from farmers</p>
            </div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {[
                { label: "Pending", value: pendingRequests.length, color: "bg-yellow-100 text-yellow-800" },
                { label: "Approved", value: approvedRequests.length, color: "bg-green-100 text-green-800" },
                { label: "Rejected", value: rejectedRequests.length, color: "bg-red-100 text-red-800" },
              ].map((stat) => (
                <Card key={stat.label} className="border-border">
                  <CardContent className="pt-6">
                    <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                    <div className={`text-2xl font-bold px-3 py-1 rounded w-fit ${stat.color}`}>{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pending Requests */}
            {pendingRequests.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground mb-4">Pending Requests</h2>
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <Card key={request.id} className="border-border">
                      <CardContent className="pt-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground mb-2">{request.equipment}</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Farmer</span>
                                <p className="font-semibold text-foreground">{request.farmerName}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Duration</span>
                                <p className="font-semibold text-foreground">{request.days} days</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Total Price</span>
                                <p className="font-semibold text-primary">₹{request.totalPrice}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Farmer Rating</span>
                                <p className="font-semibold text-foreground">{request.farmerRating}⭐</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleApprove(request.id)}
                            >
                              <Check className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-destructive hover:text-destructive bg-transparent"
                              onClick={() => handleReject(request.id)}
                            >
                              <XIcon className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Approved Requests */}
            {approvedRequests.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground mb-4">Approved Bookings</h2>
                <div className="space-y-4">
                  {approvedRequests.map((request) => (
                    <Card key={request.id} className="border-border bg-green-50/50">
                      <CardContent className="pt-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground mb-2">{request.equipment}</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Farmer</span>
                                <p className="font-semibold text-foreground">{request.farmerName}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Duration</span>
                                <p className="font-semibold text-foreground">
                                  {request.startDate} to {request.endDate}
                                </p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Total Price</span>
                                <p className="font-semibold text-primary">₹{request.totalPrice}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Status</span>
                                <p className="font-semibold text-green-600">Confirmed</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {requests.length === 0 && (
              <Card className="border-border">
                <CardContent className="pt-12 pb-12 text-center">
                  <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">No booking requests yet</p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
