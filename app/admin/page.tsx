"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Leaf,
  LogOut,
  Menu,
  X,
  TrendingUp,
  Users,
  Package,
  CheckCircle,
  BarChart3,
  Activity,
  DollarSign,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { mockUsers, mockBookings, mockEquipment } from "@/lib/mock-data"

export default function AdminDashboardPage() {
  const router = useRouter()
  const { logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeProviders: 0,
    activeFarmers: 0,
    totalBookings: 0,
  })
  const [keyMetrics, setKeyMetrics] = useState({
    totalRevenue: 0,
    activeBookings: 0,
    avgRating: 0,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let unsubscribeUsers: (() => void) | undefined
    let unsubscribeBookings: (() => void) | undefined
    let unsubscribeEquipment: (() => void) | undefined

    const setupRealtimeListeners = async () => {
      try {
        // Use mock data instead of Firebase
        const farmers = mockUsers.filter((u) => u.role === "farmer")
        const providers = mockUsers.filter((u) => u.role === "provider")

        const activeBookings = mockBookings.filter((b) => b.status === "active" || b.status === "confirmed")
        const totalRevenue = mockBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0)

        const avgRating =
          mockEquipment.length > 0 ? mockEquipment.reduce((sum, e) => sum + (e.rating || 0), 0) / mockEquipment.length : 0

        console.log("[v0] Loaded admin stats from mock data")

        setStats({
          totalUsers: mockUsers.length,
          activeProviders: providers.length,
          activeFarmers: farmers.length,
          totalBookings: mockBookings.length,
        })

        setKeyMetrics({
          totalRevenue,
          activeBookings: activeBookings.length,
          avgRating: Number(avgRating.toFixed(1)),
        })

        setIsLoading(false)
      } catch (error) {
        console.error("[v0] Error setting up admin dashboard:", error)
        setIsLoading(false)
      }
    }

    setupRealtimeListeners()

    return () => {
      if (unsubscribeUsers) {
        console.log("[v0] Cleaning up users listener")
        unsubscribeUsers()
      }
      if (unsubscribeBookings) {
        console.log("[v0] Cleaning up bookings listener")
        unsubscribeBookings()
      }
      if (unsubscribeEquipment) {
        console.log("[v0] Cleaning up equipment listener")
        unsubscribeEquipment()
      }
    }
  }, [])

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const statsDisplay = [
    {
      label: "Total Users",
      value: stats.totalUsers.toString(),
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      label: "Active Providers",
      value: stats.activeProviders.toString(),
      icon: Package,
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20",
    },
    {
      label: "Active Farmers",
      value: stats.activeFarmers.toString(),
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      label: "Total Bookings",
      value: stats.totalBookings.toString(),
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
    },
  ]

  const keyMetricsDisplay = [
    {
      label: "Total Revenue",
      value: `₹${(keyMetrics.totalRevenue / 100000).toFixed(2)}L`,
      icon: DollarSign,
      color: "text-yellow-600",
    },
    { label: "Active Bookings", value: keyMetrics.activeBookings.toString(), icon: Activity, color: "text-red-600" },
    { label: "Avg Rating", value: `${keyMetrics.avgRating}/5`, icon: CheckCircle, color: "text-green-600" },
  ]

  // Mock chart data - you can replace this with real data from Firebase
  const userGrowthData = [
    { month: "Jan", users: 1200, providers: 300 },
    { month: "Feb", users: 1900, providers: 450 },
    { month: "Mar", users: 2400, providers: 650 },
    { month: "Apr", users: 3100, providers: 850 },
    { month: "May", users: 4200, providers: 1200 },
    { month: "Jun", users: stats.totalUsers, providers: stats.activeProviders },
  ]

  const bookingTrendsData = [
    { month: "Jan", bookings: 45 },
    { month: "Feb", bookings: 78 },
    { month: "Mar", bookings: 120 },
    { month: "Apr", bookings: 156 },
    { month: "May", bookings: 234 },
    { month: "Jun", bookings: keyMetrics.activeBookings },
  ]

  const recentActivity = [
    { type: "Provider Signup", user: "Recent Provider", time: "2 hours ago", status: "pending", icon: Package },
    { type: "Equipment Listed", user: "Recent Equipment", time: "4 hours ago", status: "approved", icon: CheckCircle },
    { type: "Booking Completed", user: "Recent Farmer", time: "6 hours ago", status: "completed", icon: TrendingUp },
  ]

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
              <span className="text-xl font-bold text-foreground">AgroRent Admin</span>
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
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
                    <BarChart3 className="w-4 h-4 mr-3" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/admin/providers">
                  <Button variant="ghost" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-3" />
                    Providers
                  </Button>
                </Link>
                <Link href="/admin/users">
                  <Button variant="ghost" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-3" />
                    Farmers
                  </Button>
                </Link>
                <Link href="/admin/analytics">
                  <Button variant="ghost" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-3" />
                    Analytics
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Platform overview and key metrics</p>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent mb-4"></div>
                <p className="text-muted-foreground">Loading dashboard...</p>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {statsDisplay.map((stat) => {
                    const Icon = stat.icon
                    return (
                      <Card key={stat.label} className="border-border">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                            </div>
                            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                              <Icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {keyMetricsDisplay.map((metric) => {
                    const Icon = metric.icon
                    return (
                      <Card key={metric.label} className="border-border">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                              <p className="text-xl font-bold text-foreground">{metric.value}</p>
                            </div>
                            <Icon className={`w-8 h-8 ${metric.color} opacity-20`} />
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                <div className="grid lg:grid-cols-2 gap-6 mb-8">
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>User Growth Trend</CardTitle>
                      <CardDescription>Monthly user and provider acquisition</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={userGrowthData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis stroke="var(--muted-foreground)" />
                          <YAxis stroke="var(--muted-foreground)" />
                          <Tooltip
                            contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                          />
                          <Line
                            type="monotone"
                            dataKey="users"
                            stroke="var(--primary)"
                            strokeWidth={2}
                            dot={{ fill: "var(--primary)" }}
                            name="Total Users"
                          />
                          <Line
                            type="monotone"
                            dataKey="providers"
                            stroke="var(--secondary)"
                            strokeWidth={2}
                            dot={{ fill: "var(--secondary)" }}
                            name="Providers"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Booking Trends</CardTitle>
                      <CardDescription>Monthly booking activity</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={bookingTrendsData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis stroke="var(--muted-foreground)" />
                          <YAxis stroke="var(--muted-foreground)" />
                          <Tooltip
                            contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                          />
                          <Bar dataKey="bookings" fill="var(--primary)" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <Card className="border-border">
                      <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest platform activities</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {recentActivity.map((activity, idx) => {
                            const ActivityIcon = activity.icon
                            return (
                              <div
                                key={idx}
                                className="flex items-center justify-between pb-4 border-b border-border last:border-0"
                              >
                                <div className="flex items-center gap-3 flex-1">
                                  <div className="p-2 bg-muted rounded-lg">
                                    <ActivityIcon className="w-4 h-4 text-muted-foreground" />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-foreground">{activity.type}</p>
                                    <p className="text-sm text-muted-foreground">{activity.user}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                                  <span
                                    className={`inline-block px-2 py-1 rounded text-xs font-semibold mt-1 ${
                                      activity.status === "pending"
                                        ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300"
                                        : activity.status === "approved"
                                          ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                                          : "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
                                    }`}
                                  >
                                    {activity.status}
                                  </span>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <Card className="border-border">
                      <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Link href="/admin/providers">
                          <Button className="w-full bg-primary hover:bg-primary/90 justify-start">
                            <Users className="w-4 h-4 mr-2" />
                            Manage Providers
                          </Button>
                        </Link>
                        <Link href="/admin/users">
                          <Button variant="outline" className="w-full justify-start bg-transparent">
                            <Users className="w-4 h-4 mr-2" />
                            Manage Farmers
                          </Button>
                        </Link>
                        <Link href="/admin/analytics">
                          <Button variant="outline" className="w-full justify-start bg-transparent">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            View Analytics
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
