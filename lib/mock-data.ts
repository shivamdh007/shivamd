// Mock User type
export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: "farmer" | "provider" | "admin"
  profileCompleted: boolean
  location: string
}

// Mock Equipment type
export interface Equipment {
  id: string
  name: string
  category: string
  ownerName: string
  pricePerDay: number
  location: string
  image: string
  available: boolean
  description: string
  rating: number
  reviewCount: number
}

// Mock Booking type
export interface Booking {
  id: string
  equipmentId: string
  equipmentName: string
  ownerName: string
  userId: string
  startDate: string
  endDate: string
  totalPrice: number
  status: "pending" | "approved" | "active" | "completed" | "cancelled"
  createdAt: string
}

// Mock Users Data
export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "Rajesh Kumar",
    email: "rajesh@agrorent.com",
    phone: "+91-9876543210",
    role: "farmer",
    profileCompleted: true,
    location: "Punjab, India",
  },
  {
    id: "user-2",
    name: "Priya Singh",
    email: "priya@agrorent.com",
    phone: "+91-9876543211",
    role: "provider",
    profileCompleted: true,
    location: "Haryana, India",
  },
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@agrorent.com",
    phone: "+91-9876543212",
    role: "admin",
    profileCompleted: true,
    location: "New Delhi, India",
  },
  {
    id: "user-3",
    name: "Arjun Patel",
    email: "arjun@agrorent.com",
    phone: "+91-9876543213",
    role: "farmer",
    profileCompleted: true,
    location: "Gujarat, India",
  },
  {
    id: "user-4",
    name: "Sanjana Verma",
    email: "sanjana@agrorent.com",
    phone: "+91-9876543214",
    role: "provider",
    profileCompleted: true,
    location: "Uttar Pradesh, India",
  },
]

// Mock Equipment Data
export const mockEquipment: Equipment[] = [
  {
    id: "equip-1",
    name: "Tractor (40 HP)",
    category: "tractors",
    ownerName: "Priya Singh",
    pricePerDay: 1200,
    location: "Haryana, India",
    image: "/placeholder.jpg",
    available: true,
    description: "Heavy-duty tractor suitable for plowing and harvesting",
    rating: 4.8,
    reviewCount: 24,
  },
  {
    id: "equip-2",
    name: "Combine Harvester",
    category: "harvesters",
    ownerName: "Sanjana Verma",
    pricePerDay: 2500,
    location: "Uttar Pradesh, India",
    image: "/placeholder.jpg",
    available: true,
    description: "Modern combine harvester for wheat and rice harvesting",
    rating: 4.6,
    reviewCount: 18,
  },
  {
    id: "equip-3",
    name: "Power Sprayer",
    category: "sprayers",
    ownerName: "Priya Singh",
    pricePerDay: 300,
    location: "Haryana, India",
    image: "/placeholder.jpg",
    available: true,
    description: "Electric power sprayer for pesticide and fertilizer application",
    rating: 4.9,
    reviewCount: 31,
  },
  {
    id: "equip-4",
    name: "Rotavator",
    category: "tillers",
    ownerName: "Sanjana Verma",
    pricePerDay: 800,
    location: "Uttar Pradesh, India",
    image: "/placeholder.jpg",
    available: false,
    description: "Rotavator for soil tilling and preparation",
    rating: 4.7,
    reviewCount: 15,
  },
  {
    id: "equip-5",
    name: "Water Pump",
    category: "pumps",
    ownerName: "Priya Singh",
    pricePerDay: 250,
    location: "Haryana, India",
    image: "/placeholder.jpg",
    available: true,
    description: "High-capacity water pump for irrigation",
    rating: 4.8,
    reviewCount: 22,
  },
  {
    id: "equip-6",
    name: "Baler Machine",
    category: "balers",
    ownerName: "Sanjana Verma",
    pricePerDay: 1500,
    location: "Uttar Pradesh, India",
    image: "/placeholder.jpg",
    available: true,
    description: "Automatic baler for hay and straw baling",
    rating: 4.5,
    reviewCount: 12,
  },
]

// Mock Bookings Data
export const mockBookings: Booking[] = [
  {
    id: "booking-1",
    equipmentId: "equip-1",
    equipmentName: "Tractor (40 HP)",
    ownerName: "Priya Singh",
    userId: "user-1",
    startDate: "2024-02-01",
    endDate: "2024-02-05",
    totalPrice: 4800,
    status: "completed",
    createdAt: "2024-01-20",
  },
  {
    id: "booking-2",
    equipmentId: "equip-3",
    equipmentName: "Power Sprayer",
    ownerName: "Priya Singh",
    userId: "user-3",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    totalPrice: 600,
    status: "active",
    createdAt: "2024-02-05",
  },
  {
    id: "booking-3",
    equipmentId: "equip-2",
    equipmentName: "Combine Harvester",
    ownerName: "Sanjana Verma",
    userId: "user-1",
    startDate: "2024-02-15",
    endDate: "2024-02-20",
    totalPrice: 12500,
    status: "pending",
    createdAt: "2024-02-08",
  },
  {
    id: "booking-4",
    equipmentId: "equip-5",
    equipmentName: "Water Pump",
    ownerName: "Priya Singh",
    userId: "user-3",
    startDate: "2024-02-12",
    endDate: "2024-02-15",
    totalPrice: 750,
    status: "approved",
    createdAt: "2024-02-10",
  },
]

// Mock Analytics Data
export const mockAnalytics = {
  totalUsers: mockUsers.length,
  totalFarmers: mockUsers.filter((u) => u.role === "farmer").length,
  totalProviders: mockUsers.filter((u) => u.role === "provider").length,
  totalEquipment: mockEquipment.length,
  totalBookings: mockBookings.length,
  totalRevenue: mockBookings.reduce((sum, b) => sum + b.totalPrice, 0),
  averageRating:
    mockEquipment.length > 0
      ? mockEquipment.reduce((sum, e) => sum + e.rating, 0) / mockEquipment.length
      : 0,
}

// Helper function to get equipment by ID
export function getEquipmentById(id: string): Equipment | undefined {
  return mockEquipment.find((e) => e.id === id)
}

// Helper function to get user by ID
export function getUserById(id: string): User | undefined {
  return mockUsers.find((u) => u.id === id)
}

// Helper function to get bookings by user ID
export function getBookingsByUserId(userId: string): Booking[] {
  return mockBookings.filter((b) => b.userId === userId)
}

// Helper function to get equipment by owner name
export function getEquipmentByOwner(ownerName: string): Equipment[] {
  return mockEquipment.filter((e) => e.ownerName === ownerName)
}
