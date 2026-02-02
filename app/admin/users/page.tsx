"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Leaf, LogOut, Menu, X, Trash2, Lock, Unlock, Search, Filter, BarChart3, Users, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

interface User {
  id: number
  name: string
  email: string
  role: "farmer"
  location: string
  joinDate: string
  status: "active" | "suspended"
  bookings: number
  totalSpent?: number
  rating?: number
  lastActive?: string
}

export default function ManageUsersPage() {
  const router = useRouter()
  const { logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "suspended">("all")

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh@example.com",
      role: "farmer",
      location: "Mumbai, Maharashtra",
      joinDate: "2025-01-15",
      status: "active",
      bookings: 12,
      totalSpent: 125000,
      rating: 4.7,
      lastActive: "2 hours ago",
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@example.com",
      role: "farmer",
      location: "Pune, Maharashtra",
      joinDate: "2025-03-10",
      status: "active",
      bookings: 8,
      totalSpent: 85000,
      rating: 4.5,
      lastActive: "1 day ago",
    },
    {
      id: 3,
      name: "Amit Patel",
      email: "amit@example.com",
      role: "farmer",
      location: "Nashik, Maharashtra",
      joinDate: "2025-04-05",
      status: "suspended",
      bookings: 3,
      totalSpent: 35000,
      rating: 3.2,
      lastActive: "5 days ago",
    },
    {
      id: 4,
      name: "Suresh Desai",
      email: "suresh@example.com",
      role: "farmer",
      location: "Aurangabad, Maharashtra",
      joinDate: "2025-02-20",
      status: "active",
      bookings: 15,
      totalSpent: 165000,
      rating: 4.8,
      lastActive: "30 minutes ago",
    },
    {
      id: 5,
      name: "Meera Sharma",
      email: "meera@example.com",
      role: "farmer",
      location: "Nagpur, Maharashtra",
      joinDate: "2025-05-12",
      status: "active",
      bookings: 6,
      totalSpent: 72000,
      rating: 4.3,
      lastActive: "3 hours ago",
    },
  ])

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = filterStatus === "all" || user.status === filterStatus

    return matchesSearch && matchesFilter
  })

  const handleSuspend = (id: number) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, status: "suspended" as const } : u)))
  }

  const handleActivate = (id: number) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, status: "active" as const } : u)))
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this farmer? This action cannot be undone.")) {
      setUsers(users.filter((u) => u.id !== id))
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
    totalFarmers: users.length,
    activeFarmers: users.filter((u) => u.status === "active").length,
    suspendedFarmers: users.filter((u) => u.status === "suspended").length,
    totalBookings: users.reduce((sum, u) => sum + u.bookings, 0),
    totalSpent: users.reduce((sum, u) => sum + (u.totalSpent || 0), 0),
    avgRating: (users.reduce((sum, u) => sum + (u.rating || 0), 0) / users.length).toFixed(1),
  }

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
                  <Button variant="ghost" className="w-full justify-start">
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
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Farmer Management</h1>
              <p className="text-muted-foreground">View and manage all registered farmers</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                {
                  label: "Total Farmers",
                  value: stats.totalFarmers,
                  icon: Users,
                  color: "bg-blue-50 dark:bg-blue-900/20",
                  textColor: "text-blue-600",
                },
                {
                  label: "Active Farmers",
                  value: stats.activeFarmers,
                  icon: TrendingUp,
                  color: "bg-green-50 dark:bg-green-900/20",
                  textColor: "text-green-600",
                },
                {
                  label: "Total Bookings",
                  value: stats.totalBookings,
                  icon: TrendingUp,
                  color: "bg-purple-50 dark:bg-purple-900/20",
                  textColor: "text-purple-600",
                },
                {
                  label: "Total Spent",
                  value: `₹${(stats.totalSpent / 100000).toFixed(1)}L`,
                  icon: TrendingUp,
                  color: "bg-orange-50 dark:bg-orange-900/20",
                  textColor: "text-orange-600",
                },
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.label} className="border-border">
                    <CardContent className="pt-6">
                      <div className={`p-3 rounded-lg ${stat.color} w-fit mb-3`}>
                        <Icon className={`w-5 h-5 ${stat.textColor}`} />
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="mb-8 space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search farmers by name, email, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  {(["all", "active", "suspended"] as const).map((status) => (
                    <Button
                      key={status}
                      variant={filterStatus === status ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterStatus(status)}
                      className={filterStatus === status ? "bg-primary" : "bg-transparent"}
                    >
                      <Filter className="w-4 h-4 mr-1" />
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Farmers List */}
            <div className="space-y-4">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <Card
                    key={user.id}
                    className={`border-border ${user.status === "suspended" ? "bg-red-50/30 dark:bg-red-900/10" : ""}`}
                  >
                    <CardContent className="pt-6">
                      <div className="grid md:grid-cols-3 gap-6 mb-4">
                        {/* Farmer Info */}
                        <div>
                          <h3 className="font-semibold text-foreground mb-3">{user.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">Email:</span>
                              <p className="text-foreground">{user.email}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Location:</span>
                              <p className="text-foreground">{user.location}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Joined:</span>
                              <p className="text-foreground">{user.joinDate}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Last Active:</span>
                              <p className="text-foreground">{user.lastActive}</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="space-y-3">
                            <div className="bg-muted rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Total Bookings</p>
                              <p className="text-lg font-bold text-foreground">{user.bookings}</p>
                            </div>
                            <div className="bg-muted rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
                              <p className="text-lg font-bold text-foreground">
                                ₹{(user.totalSpent! / 100000).toFixed(1)}L
                              </p>
                            </div>
                            <div className="bg-muted rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Rating</p>
                              <p className="text-lg font-bold text-foreground">★ {user.rating}</p>
                            </div>
                          </div>
                        </div>

                        {/* Status */}
                        <div className="flex flex-col justify-between">
                          <div>
                            <span
                              className={`inline-block px-3 py-1 rounded text-xs font-semibold ${
                                user.status === "active"
                                  ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                                  : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
                              }`}
                            >
                              {user.status === "active" ? "✓ Active" : "⊘ Suspended"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-4 border-t border-border flex-wrap">
                        {user.status === "active" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleSuspend(user.id)}
                            className="bg-transparent"
                          >
                            <Lock className="w-4 h-4 mr-1" />
                            Suspend
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleActivate(user.id)}
                            className="bg-transparent"
                          >
                            <Unlock className="w-4 h-4 mr-1" />
                            Activate
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive hover:text-destructive bg-transparent"
                          onClick={() => handleDelete(user.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="border-border">
                  <CardContent className="pt-12 pb-12 text-center">
                    <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground">No farmers found</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
