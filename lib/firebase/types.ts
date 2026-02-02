// Generic timestamp type that works with both Firebase Timestamp and Date
type FirestoreTimestamp = { toDate: () => Date } | Date | any

// User document in Firestore
export interface FirestoreUser {
  id: string
  email: string
  name: string
  phone: string
  role: "farmer" | "provider" | "admin"
  emailVerified: boolean
  profileCompleted: boolean
  location?: string
  createdAt: FirestoreTimestamp
  updatedAt: FirestoreTimestamp
}

// Equipment document in Firestore
export interface FirestoreEquipment {
  id: string
  ownerId: string
  ownerName: string
  name: string
  category: string
  description: string
  pricePerDay: number
  location: string
  available: boolean
  image: string
  images?: string[]
  rating: number
  reviewCount: number
  specifications?: Record<string, string>
  createdAt: FirestoreTimestamp
  updatedAt: FirestoreTimestamp
}

// Booking document in Firestore
export interface FirestoreBooking {
  id: string
  equipmentId: string
  equipmentName: string
  farmerId: string
  farmerName: string
  providerId: string
  providerName: string
  startDate: FirestoreTimestamp
  endDate: FirestoreTimestamp
  totalPrice: number
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled"
  createdAt: FirestoreTimestamp
  updatedAt: FirestoreTimestamp
}

// Review document in Firestore
export interface FirestoreReview {
  id: string
  equipmentId: string
  bookingId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: FirestoreTimestamp
}

// Auth user combined with Firestore profile
export interface AuthUser {
  id: string
  email: string
  name: string
  phone: string
  role: "farmer" | "provider" | "admin"
  emailVerified: boolean
  profileCompleted: boolean
  location?: string
}

// Signup data
export interface SignupData {
  name: string
  email: string
  phone: string
  password: string
  role: "farmer" | "provider"
}
