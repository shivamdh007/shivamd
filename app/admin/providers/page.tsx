"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Leaf, LogOut, Menu, X, Check, XIcon, Eye, Search, Filter, BarChart3, Users } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

interface ProviderRequest {
  id: number
  name: string
  email: string
  phone: string
  location: string
  businessType: string
  yearsExperience: number
  equipment: string[]
  status: "pending" | "approved" | "rejected"
  submittedDate: string
  documents: string[]
  revenue?: number
  bookings?: number
  rating?: number
}

export default function ProviderApprovalsPage() {
  const router = useRouter()
  const { logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "approved" | "rejected">("all")

  const [providers, setProviders] = useState<ProviderRequest[]>([
    {
      id: 1,
      name: "Green Fields Farm",
      email: "contact@greenfields.com",
      phone: "+91 98765 43210",
      location: "Mumbai, Maharashtra",
      businessType: "Equipment Rental",
      yearsExperience: 5,
      equipment: ["Tractors", "Ploughs", "Harvesters"],
      status: "pending",
      submittedDate: "2025-10-18",
      documents: ["GST Certificate", "Business License", "Insurance"],
      revenue: 450000,
      bookings: 89,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Harvest Pro",
      email: "info@harvestpro.com",
      phone: "+91 87654 32109",
      location: "Pune, Maharashtra",
      businessType: "Agricultural Equipment",
      yearsExperience: 8,
      equipment: ["Harvesters", "Threshers", "Balers"],
      status: "pending",
      submittedDate: "2025-10-17",
      documents: ["GST Certificate", "Business License", "Insurance", "Bank Details"],
      revenue: 380000,
      bookings: 76,
      rating: 4.6,
    },
    {
      id: 3,
      name: "Water Solutions",
      email: "support@watersolutions.com",
      phone: "+91 76543 21098",
      location: "Aurangabad, Maharashtra",
      businessType: "Irrigation Equipment",
      yearsExperience: 3,
      equipment: ["Pumps", "Sprayers", "Drip Systems"],
      status: "approved",
      submittedDate: "2025-10-10",
      documents: ["GST Certificate", "Business License", "Insurance"],
      revenue: 320000,
      bookings: 64,
      rating: 4.4,
    },
    {
      id: 4,
      name: "Farm Solutions Ltd",
      email: "contact@farmsolutions.com",
      phone: "+91 65432 10987",
      location: "Nashik, Maharashtra",
      businessType: "Equipment Rental",
      yearsExperience: 6,
      equipment: ["Tractors", "Seeders", "Sprayers"],
      status: "approved",
      submittedDate: "2025-10-05",
      documents: ["GST Certificate", "Business License", "Insurance"],
      revenue: 280000,
      bookings: 56,
      rating: 4.3,
    },
  ])

  const filteredProviders = providers.filter((provider) => {
    const matchesSearch =
      provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = filterStatus === "all" || provider.status === filterStatus

    return matchesSearch && matchesFilter
  })

  const handleApprove = (id: number) => {
    setProviders(providers.map((p) => (p.id === id ? { ...p, status: "approved" as const } : p)))
  }

  const handleReject = (id: number) => {
    setProviders(providers.map((p) => (p.id === id ? { ...p, status: "rejected" as const } : p)))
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
    total: providers.length,
    pending: providers.filter((p) => p.status === "pending").length,
    approved: providers.filter((p) => p.status === "approved").length,
    rejected: providers.filter((p) => p.status === "rejected").length,
    totalRevenue: providers.reduce((sum, p) => sum + (p.revenue || 0), 0),
    totalBookings: providers.reduce((sum, p) => sum + (p.bookings || 0), 0),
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
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Provider Management</h1>
              <p className="text-muted-foreground">Review, approve, and manage equipment providers</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                {
                  label: "Total Providers",
                  value: stats.total,
                  color: "bg-blue-50 dark:bg-blue-900/20",
                  textColor: "text-blue-600",
                },
                {
                  label: "Pending",
                  value: stats.pending,
                  color: "bg-yellow-50 dark:bg-yellow-900/20",
                  textColor: "text-yellow-600",
                },
                {
                  label: "Approved",
                  value: stats.approved,
                  color: "bg-green-50 dark:bg-green-900/20",
                  textColor: "text-green-600",
                },
                {
                  label: "Total Revenue",
                  value: `₹${(stats.totalRevenue / 100000).toFixed(1)}L`,
                  color: "bg-purple-50 dark:bg-purple-900/20",
                  textColor: "text-purple-600",
                },
              ].map((stat) => (
                <Card key={stat.label} className="border-border">
                  <CardContent className="pt-6">
                    <div className={`p-3 rounded-lg ${stat.color} w-fit mb-3`}>
                      <p className={`text-sm font-semibold ${stat.textColor}`}>{stat.label}</p>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mb-8 space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  {(["all", "pending", "approved", "rejected"] as const).map((status) => (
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

            {/* Providers List */}
            <div className="space-y-4">
              {filteredProviders.length > 0 ? (
                filteredProviders.map((provider) => (
                  <Card
                    key={provider.id}
                    className={`border-border ${provider.status === "approved" ? "bg-green-50/30 dark:bg-green-900/10" : provider.status === "rejected" ? "bg-red-50/30 dark:bg-red-900/10" : ""}`}
                  >
                    <CardContent className="pt-6">
                      <div className="grid md:grid-cols-3 gap-6 mb-4">
                        {/* Provider Info */}
                        <div>
                          <h3 className="font-semibold text-foreground mb-3">{provider.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">Email:</span>
                              <p className="text-foreground">{provider.email}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Phone:</span>
                              <p className="text-foreground">{provider.phone}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Location:</span>
                              <p className="text-foreground">{provider.location}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Experience:</span>
                              <p className="text-foreground">{provider.yearsExperience} years</p>
                            </div>
                          </div>
                        </div>

                        {/* Equipment & Documents */}
                        <div>
                          <div className="mb-4">
                            <p className="text-sm font-semibold text-muted-foreground mb-2">Equipment Types:</p>
                            <div className="flex flex-wrap gap-2">
                              {provider.equipment.map((eq) => (
                                <span
                                  key={eq}
                                  className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-semibold"
                                >
                                  {eq}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-2">Documents:</p>
                            <div className="flex flex-wrap gap-2">
                              {provider.documents.map((doc) => (
                                <span key={doc} className="px-2 py-1 bg-muted text-foreground rounded text-xs">
                                  ✓ {doc}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="space-y-3">
                            <div className="bg-muted rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Revenue</p>
                              <p className="text-lg font-bold text-foreground">
                                ₹{(provider.revenue! / 100000).toFixed(1)}L
                              </p>
                            </div>
                            <div className="bg-muted rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Bookings</p>
                              <p className="text-lg font-bold text-foreground">{provider.bookings}</p>
                            </div>
                            <div className="bg-muted rounded-lg p-3">
                              <p className="text-xs text-muted-foreground mb-1">Rating</p>
                              <p className="text-lg font-bold text-foreground">★ {provider.rating}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4 border-t border-border flex-wrap">
                        {provider.status === "pending" && (
                          <>
                            <Button
                              className="flex-1 bg-green-600 hover:bg-green-700"
                              onClick={() => handleApprove(provider.id)}
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              className="flex-1 bg-transparent"
                              variant="outline"
                              onClick={() => handleReject(provider.id)}
                            >
                              <XIcon className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                          </>
                        )}
                        {provider.status === "approved" && (
                          <span className="px-3 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded text-sm font-semibold">
                            ✓ Approved
                          </span>
                        )}
                        {provider.status === "rejected" && (
                          <span className="px-3 py-2 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded text-sm font-semibold">
                            ✗ Rejected
                          </span>
                        )}
                        <Button className="flex-1 bg-transparent" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="border-border">
                  <CardContent className="pt-12 pb-12 text-center">
                    <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground">No providers found</p>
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
