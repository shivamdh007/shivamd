"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, LogOut, Menu, X, Users, TrendingUp, DollarSign, Activity, BarChart3 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as PieChartComponent,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface AnalyticsData {
  totalUsers: number
  totalFarmers: number
  totalProviders: number
  activeBookings: number
  totalRevenue: number
  averageRating: number
  userGrowth: Array<{ month: string; users: number }>
  bookingTrends: Array<{ month: string; bookings: number }>
  providerStats: Array<{ name: string; revenue: number; bookings: number; rating: number }>
  equipmentCategories: Array<{ name: string; count: number }>
}

export default function AdminAnalyticsPage() {
  const router = useRouter()
  const { logout, userRole } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalUsers: 5234,
    totalFarmers: 3456,
    totalProviders: 1778,
    activeBookings: 342,
    totalRevenue: 2847500,
    averageRating: 4.6,
    userGrowth: [
      { month: "Jan", users: 1200 },
      { month: "Feb", users: 1900 },
      { month: "Mar", users: 2400 },
      { month: "Apr", users: 3100 },
      { month: "May", users: 4200 },
      { month: "Jun", users: 5234 },
    ],
    bookingTrends: [
      { month: "Jan", bookings: 45 },
      { month: "Feb", bookings: 78 },
      { month: "Mar", bookings: 120 },
      { month: "Apr", bookings: 156 },
      { month: "May", bookings: 234 },
      { month: "Jun", bookings: 342 },
    ],
    providerStats: [
      { name: "Green Fields Equipment", revenue: 450000, bookings: 89, rating: 4.8 },
      { name: "Harvest Pro Rentals", revenue: 380000, bookings: 76, rating: 4.6 },
      { name: "Farm Solutions Ltd", revenue: 320000, bookings: 64, rating: 4.4 },
      { name: "Agricultural Supplies", revenue: 280000, bookings: 56, rating: 4.3 },
      { name: "Equipment Hub", revenue: 240000, bookings: 48, rating: 4.2 },
    ],
    equipmentCategories: [
      { name: "Tractors", count: 234 },
      { name: "Harvesters", count: 156 },
      { name: "Ploughs", count: 189 },
      { name: "Irrigation", count: 145 },
      { name: "Others", count: 276 },
    ],
  })

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const COLORS = ["#D4A574", "#65A15E", "#8B7355", "#C4A747", "#A89968"]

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
                    <Users className="w-4 h-4 mr-3" />
                    Providers
                  </Button>
                </Link>
                <Link href="/admin/users">
                  <Button variant="ghost" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-3" />
                    Users
                  </Button>
                </Link>
                <Link href="/admin/analytics">
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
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
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Analytics Dashboard</h1>
              <p className="text-muted-foreground">Platform statistics and performance metrics</p>
            </div>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                {
                  label: "Total Users",
                  value: analyticsData.totalUsers.toLocaleString(),
                  icon: Users,
                  color: "text-blue-500",
                },
                {
                  label: "Active Bookings",
                  value: analyticsData.activeBookings,
                  icon: Activity,
                  color: "text-green-500",
                },
                {
                  label: "Total Revenue",
                  value: `₹${(analyticsData.totalRevenue / 100000).toFixed(1)}L`,
                  icon: DollarSign,
                  color: "text-yellow-500",
                },
                { label: "Avg Rating", value: analyticsData.averageRating, icon: TrendingUp, color: "text-purple-500" },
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

            {/* User Breakdown */}
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              <Card className="border-border lg:col-span-2">
                <CardHeader>
                  <CardTitle>User Growth Trend</CardTitle>
                  <CardDescription>Monthly user acquisition</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={analyticsData.userGrowth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis stroke="var(--muted-foreground)" />
                      <YAxis stroke="var(--muted-foreground)" />
                      <Tooltip contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }} />
                      <Line
                        type="monotone"
                        dataKey="users"
                        stroke="var(--primary)"
                        strokeWidth={2}
                        dot={{ fill: "var(--primary)" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle>User Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Farmers</span>
                        <span className="font-semibold text-foreground">
                          {analyticsData.totalFarmers.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${(analyticsData.totalFarmers / analyticsData.totalUsers) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Providers</span>
                        <span className="font-semibold text-foreground">
                          {analyticsData.totalProviders.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-secondary h-2 rounded-full"
                          style={{ width: `${(analyticsData.totalProviders / analyticsData.totalUsers) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Trends & Equipment Categories */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Booking Trends</CardTitle>
                  <CardDescription>Monthly booking activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analyticsData.bookingTrends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis stroke="var(--muted-foreground)" />
                      <YAxis stroke="var(--muted-foreground)" />
                      <Tooltip contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }} />
                      <Bar dataKey="bookings" fill="var(--primary)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Equipment Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChartComponent>
                      <Pie
                        data={analyticsData.equipmentCategories}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, count }) => `${name}: ${count}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {analyticsData.equipmentCategories.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChartComponent>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Top Providers */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Top Performing Providers</CardTitle>
                <CardDescription>Providers by revenue and bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Provider Name</th>
                        <th className="text-right py-3 px-4 font-semibold text-foreground">Revenue</th>
                        <th className="text-right py-3 px-4 font-semibold text-foreground">Bookings</th>
                        <th className="text-right py-3 px-4 font-semibold text-foreground">Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analyticsData.providerStats.map((provider, index) => (
                        <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="py-3 px-4 text-foreground">{provider.name}</td>
                          <td className="text-right py-3 px-4 text-foreground font-semibold">
                            ₹{(provider.revenue / 100000).toFixed(1)}L
                          </td>
                          <td className="text-right py-3 px-4 text-foreground">{provider.bookings}</td>
                          <td className="text-right py-3 px-4">
                            <span className="inline-flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-2 py-1 rounded-full text-sm font-semibold">
                              ★ {provider.rating}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
