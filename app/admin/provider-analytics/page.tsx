"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, LogOut, Menu, X, TrendingUp, DollarSign, Users, Star } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface ProviderAnalytics {
  id: number
  name: string
  email: string
  location: string
  totalRevenue: number
  monthlyRevenue: number
  totalBookings: number
  activeBookings: number
  rating: number
  reviews: number
  equipmentCount: number
  joinDate: string
  revenueHistory: Array<{ month: string; revenue: number }>
  bookingHistory: Array<{ month: string; bookings: number }>
}

export default function ProviderAnalyticsPage() {
  const router = useRouter()
  const { logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedProvider, setSelectedProvider] = useState<number | null>(null)

  const [providers, setProviders] = useState<ProviderAnalytics[]>([
    {
      id: 1,
      name: "Green Fields Equipment",
      email: "contact@greenfields.com",
      location: "Mumbai, Maharashtra",
      totalRevenue: 450000,
      monthlyRevenue: 85000,
      totalBookings: 89,
      activeBookings: 12,
      rating: 4.8,
      reviews: 45,
      equipmentCount: 24,
      joinDate: "2024-01-15",
      revenueHistory: [
        { month: "Jan", revenue: 45000 },
        { month: "Feb", revenue: 52000 },
        { month: "Mar", revenue: 68000 },
        { month: "Apr", revenue: 72000 },
        { month: "May", revenue: 78000 },
        { month: "Jun", revenue: 85000 },
      ],
      bookingHistory: [
        { month: "Jan", bookings: 12 },
        { month: "Feb", bookings: 14 },
        { month: "Mar", bookings: 18 },
        { month: "Apr", bookings: 16 },
        { month: "May", bookings: 19 },
        { month: "Jun", bookings: 20 },
      ],
    },
    {
      id: 2,
      name: "Harvest Pro Rentals",
      email: "info@harvestpro.com",
      location: "Pune, Maharashtra",
      totalRevenue: 380000,
      monthlyRevenue: 72000,
      totalBookings: 76,
      activeBookings: 8,
      rating: 4.6,
      reviews: 38,
      equipmentCount: 18,
      joinDate: "2024-02-20",
      revenueHistory: [
        { month: "Jan", revenue: 38000 },
        { month: "Feb", revenue: 45000 },
        { month: "Mar", revenue: 52000 },
        { month: "Apr", revenue: 58000 },
        { month: "May", revenue: 65000 },
        { month: "Jun", revenue: 72000 },
      ],
      bookingHistory: [
        { month: "Jan", bookings: 10 },
        { month: "Feb", bookings: 12 },
        { month: "Mar", bookings: 14 },
        { month: "Apr", bookings: 13 },
        { month: "May", bookings: 15 },
        { month: "Jun", bookings: 16 },
      ],
    },
    {
      id: 3,
      name: "Farm Solutions Ltd",
      email: "support@farmsolutions.com",
      location: "Aurangabad, Maharashtra",
      totalRevenue: 320000,
      monthlyRevenue: 58000,
      totalBookings: 64,
      activeBookings: 6,
      rating: 4.4,
      reviews: 32,
      equipmentCount: 15,
      joinDate: "2024-03-10",
      revenueHistory: [
        { month: "Jan", revenue: 32000 },
        { month: "Feb", revenue: 38000 },
        { month: "Mar", revenue: 42000 },
        { month: "Apr", revenue: 48000 },
        { month: "May", revenue: 52000 },
        { month: "Jun", revenue: 58000 },
      ],
      bookingHistory: [
        { month: "Jan", bookings: 8 },
        { month: "Feb", bookings: 10 },
        { month: "Mar", bookings: 11 },
        { month: "Apr", bookings: 12 },
        { month: "May", bookings: 13 },
        { month: "Jun", bookings: 14 },
      ],
    },
  ])

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const currentProvider = selectedProvider ? providers.find((p) => p.id === selectedProvider) : null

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
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Admin Menu</h3>
              <div className="space-y-2">
                <Link href="/admin">
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/admin/providers">
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    Approvals
                  </Button>
                </Link>
                <Link href="/admin/provider-analytics">
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
                    <TrendingUp className="w-4 h-4 mr-3" />
                    Provider Analytics
                  </Button>
                </Link>
                <Link href="/admin/analytics">
                  <Button variant="ghost" className="w-full justify-start">
                    <Leaf className="w-4 h-4 mr-3" />
                    Platform Analytics
                  </Button>
                </Link>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Provider Profit Analytics</h1>
              <p className="text-muted-foreground">Track revenue and performance metrics for all providers</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
              {/* Provider List */}
              <div className="lg:col-span-1">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">Providers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {providers.map((provider) => (
                        <button
                          key={provider.id}
                          onClick={() => setSelectedProvider(provider.id)}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            selectedProvider === provider.id
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted hover:bg-muted/80 text-foreground"
                          }`}
                        >
                          <div className="font-semibold text-sm">{provider.name}</div>
                          <div className="text-xs opacity-75">₹{(provider.monthlyRevenue / 1000).toFixed(0)}K/mo</div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Provider Details */}
              {currentProvider && (
                <div className="lg:col-span-3 space-y-6">
                  {/* Key Metrics */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        label: "Total Revenue",
                        value: `₹${(currentProvider.totalRevenue / 100000).toFixed(1)}L`,
                        icon: DollarSign,
                        color: "text-green-500",
                      },
                      {
                        label: "Monthly Revenue",
                        value: `₹${(currentProvider.monthlyRevenue / 1000).toFixed(0)}K`,
                        icon: TrendingUp,
                        color: "text-blue-500",
                      },
                      {
                        label: "Total Bookings",
                        value: currentProvider.totalBookings,
                        icon: Users,
                        color: "text-purple-500",
                      },
                      {
                        label: "Rating",
                        value: `${currentProvider.rating} ★`,
                        icon: Star,
                        color: "text-yellow-500",
                      },
                    ].map((metric) => {
                      const Icon = metric.icon
                      return (
                        <Card key={metric.label} className="border-border">
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                              </div>
                              <Icon className={`w-8 h-8 ${metric.color}`} />
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>

                  {/* Revenue Trend */}
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Revenue Trend</CardTitle>
                      <CardDescription>Monthly revenue over the last 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={currentProvider.revenueHistory}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis stroke="var(--muted-foreground)" />
                          <YAxis stroke="var(--muted-foreground)" />
                          <Tooltip
                            contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                          />
                          <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="var(--primary)"
                            strokeWidth={2}
                            dot={{ fill: "var(--primary)" }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Booking Trend */}
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Booking Activity</CardTitle>
                      <CardDescription>Monthly bookings over the last 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={currentProvider.bookingHistory}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis stroke="var(--muted-foreground)" />
                          <YAxis stroke="var(--muted-foreground)" />
                          <Tooltip
                            contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                          />
                          <Bar dataKey="bookings" fill="var(--secondary)" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Provider Info */}
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Provider Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Name</p>
                            <p className="font-semibold text-foreground">{currentProvider.name}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="font-semibold text-foreground">{currentProvider.email}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Location</p>
                            <p className="font-semibold text-foreground">{currentProvider.location}</p>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Member Since</p>
                            <p className="font-semibold text-foreground">{currentProvider.joinDate}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Equipment Listed</p>
                            <p className="font-semibold text-foreground">{currentProvider.equipmentCount}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Customer Reviews</p>
                            <p className="font-semibold text-foreground">{currentProvider.reviews}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {!currentProvider && (
                <div className="lg:col-span-3">
                  <Card className="border-border">
                    <CardContent className="pt-12 pb-12 text-center">
                      <p className="text-muted-foreground">Select a provider to view detailed analytics</p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
