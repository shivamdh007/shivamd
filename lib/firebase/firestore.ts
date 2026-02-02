import { getFirebaseDb } from "./config"
import { isFirebaseConfigured } from "./is-configured"
import type { FirestoreUser, FirestoreEquipment, FirestoreBooking, FirestoreReview } from "./types"

// Collection names
export const COLLECTIONS = {
  USERS: "users",
  EQUIPMENT: "equipment",
  BOOKINGS: "bookings",
  REVIEWS: "reviews",
} as const

// Helper to get Firestore instance and modules safely
async function getFirestoreModules() {
  if (typeof window === "undefined") {
    throw new Error("Firestore can only be used in browser environment")
  }

  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured")
  }

  const db = await getFirebaseDb()
  if (!db) {
    throw new Error("Firestore is not initialized")
  }

  const firestoreModule = await import("firebase/firestore")
  return { db, ...firestoreModule }
}

// ============ USER OPERATIONS ============

export async function createUserDocument(userId: string, data: Omit<FirestoreUser, "id" | "createdAt" | "updatedAt">) {
  const { db, doc, setDoc, serverTimestamp } = await getFirestoreModules()
  const userRef = doc(db, COLLECTIONS.USERS, userId)
  await setDoc(userRef, {
    ...data,
    id: userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function getUserDocument(userId: string): Promise<FirestoreUser | null> {
  const { db, doc, getDoc } = await getFirestoreModules()
  const userRef = doc(db, COLLECTIONS.USERS, userId)
  const userSnap = await getDoc(userRef)
  
  if (userSnap.exists()) {
    return userSnap.data() as FirestoreUser
  }
  return null
}

export async function updateUserDocument(userId: string, data: Partial<FirestoreUser>) {
  const { db, doc, updateDoc, serverTimestamp } = await getFirestoreModules()
  const userRef = doc(db, COLLECTIONS.USERS, userId)
  await updateDoc(userRef, {
    ...data,
    updatedAt: serverTimestamp(),
  })
}

// ============ EQUIPMENT OPERATIONS ============

export async function getEquipmentList(): Promise<FirestoreEquipment[]> {
  const { db, collection, getDocs, query, orderBy } = await getFirestoreModules()
  const equipmentRef = collection(db, COLLECTIONS.EQUIPMENT)
  const q = query(equipmentRef, orderBy("createdAt", "desc"))
  const querySnapshot = await getDocs(q)
  
  return querySnapshot.docs.map((docSnap: any) => ({
    id: docSnap.id,
    ...docSnap.data(),
  })) as FirestoreEquipment[]
}

export async function getEquipmentById(equipmentId: string): Promise<FirestoreEquipment | null> {
  const { db, doc, getDoc } = await getFirestoreModules()
  const equipmentRef = doc(db, COLLECTIONS.EQUIPMENT, equipmentId)
  const equipmentSnap = await getDoc(equipmentRef)
  
  if (equipmentSnap.exists()) {
    return { id: equipmentSnap.id, ...equipmentSnap.data() } as FirestoreEquipment
  }
  return null
}

export async function getEquipmentByOwner(ownerId: string): Promise<FirestoreEquipment[]> {
  const { db, collection, getDocs, query, where, orderBy } = await getFirestoreModules()
  const equipmentRef = collection(db, COLLECTIONS.EQUIPMENT)
  const q = query(equipmentRef, where("ownerId", "==", ownerId), orderBy("createdAt", "desc"))
  const querySnapshot = await getDocs(q)
  
  return querySnapshot.docs.map((docSnap: any) => ({
    id: docSnap.id,
    ...docSnap.data(),
  })) as FirestoreEquipment[]
}

export async function createEquipment(data: Omit<FirestoreEquipment, "id" | "createdAt" | "updatedAt">) {
  const { db, collection, doc, setDoc, serverTimestamp } = await getFirestoreModules()
  const equipmentRef = doc(collection(db, COLLECTIONS.EQUIPMENT))
  await setDoc(equipmentRef, {
    ...data,
    id: equipmentRef.id,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return equipmentRef.id
}

export async function updateEquipment(equipmentId: string, data: Partial<FirestoreEquipment>) {
  const { db, doc, updateDoc, serverTimestamp } = await getFirestoreModules()
  const equipmentRef = doc(db, COLLECTIONS.EQUIPMENT, equipmentId)
  await updateDoc(equipmentRef, {
    ...data,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteEquipment(equipmentId: string) {
  const { db, doc, deleteDoc } = await getFirestoreModules()
  const equipmentRef = doc(db, COLLECTIONS.EQUIPMENT, equipmentId)
  await deleteDoc(equipmentRef)
}

// ============ BOOKING OPERATIONS ============

export async function createBooking(data: Omit<FirestoreBooking, "id" | "createdAt" | "updatedAt">) {
  const { db, collection, doc, setDoc, serverTimestamp } = await getFirestoreModules()
  const bookingRef = doc(collection(db, COLLECTIONS.BOOKINGS))
  await setDoc(bookingRef, {
    ...data,
    id: bookingRef.id,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return bookingRef.id
}

export async function getBookingsByFarmer(farmerId: string): Promise<FirestoreBooking[]> {
  const { db, collection, getDocs, query, where, orderBy } = await getFirestoreModules()
  const bookingsRef = collection(db, COLLECTIONS.BOOKINGS)
  const q = query(bookingsRef, where("farmerId", "==", farmerId), orderBy("createdAt", "desc"))
  const querySnapshot = await getDocs(q)
  
  return querySnapshot.docs.map((docSnap: any) => ({
    id: docSnap.id,
    ...docSnap.data(),
  })) as FirestoreBooking[]
}

export async function getBookingsByProvider(providerId: string): Promise<FirestoreBooking[]> {
  const { db, collection, getDocs, query, where, orderBy } = await getFirestoreModules()
  const bookingsRef = collection(db, COLLECTIONS.BOOKINGS)
  const q = query(bookingsRef, where("providerId", "==", providerId), orderBy("createdAt", "desc"))
  const querySnapshot = await getDocs(q)
  
  return querySnapshot.docs.map((docSnap: any) => ({
    id: docSnap.id,
    ...docSnap.data(),
  })) as FirestoreBooking[]
}

export async function updateBookingStatus(bookingId: string, status: FirestoreBooking["status"]) {
  const { db, doc, updateDoc, serverTimestamp } = await getFirestoreModules()
  const bookingRef = doc(db, COLLECTIONS.BOOKINGS, bookingId)
  await updateDoc(bookingRef, {
    status,
    updatedAt: serverTimestamp(),
  })
}

// ============ REVIEW OPERATIONS ============

export async function createReview(data: Omit<FirestoreReview, "id" | "createdAt">) {
  const { db, collection, doc, setDoc, serverTimestamp } = await getFirestoreModules()
  const reviewRef = doc(collection(db, COLLECTIONS.REVIEWS))
  await setDoc(reviewRef, {
    ...data,
    id: reviewRef.id,
    createdAt: serverTimestamp(),
  })
  return reviewRef.id
}

export async function getReviewsByEquipment(equipmentId: string): Promise<FirestoreReview[]> {
  const { db, collection, getDocs, query, where, orderBy } = await getFirestoreModules()
  const reviewsRef = collection(db, COLLECTIONS.REVIEWS)
  const q = query(reviewsRef, where("equipmentId", "==", equipmentId), orderBy("createdAt", "desc"))
  const querySnapshot = await getDocs(q)
  
  return querySnapshot.docs.map((docSnap: any) => ({
    id: docSnap.id,
    ...docSnap.data(),
  })) as FirestoreReview[]
}
