"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Loader2, ShieldCheck } from "lucide-react"
import { useState } from "react"
import Script from "next/script"

const RAZORPAY_KEY_ID = "YOUR_KEY_ID" // Replace with your Razorpay Key ID
const BACKEND_URL = "YOUR_BACKEND_URL" // Replace with your backend URL
const EQUIPMENT_NAME = "Tractor Rental" // Dynamic - can be passed via URL params
const AMOUNT = 500 // Amount in rupees (will be converted to paise)

export default function PaymentPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)

  const startPayment = async () => {
    if (!razorpayLoaded) {
      alert("Payment gateway is still loading. Please wait...")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch(`${BACKEND_URL}/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: AMOUNT,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create order")
      }

      const order = await response.json()

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "AgroRent",
        description: "Rental Equipment Payment",
        order_id: order.id,
        handler: (response: any) => {
          alert(
            `Payment Successful!\nPayment ID: ${response.razorpay_payment_id}\nOrder ID: ${response.razorpay_order_id}`,
          )
          setIsLoading(false)

          // You can redirect or update UI here
          // Example: window.location.href = "/dashboard/bookings"
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        theme: {
          color: "#2f7a4f", // AgroRent green theme
        },
        modal: {
          ondismiss: () => {
            setIsLoading(false)
          },
        },
      }

      const razorpay = new (window as any).Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error("Payment error:", error)
      alert("Payment initialization failed. Please check your configuration and try again.")
      setIsLoading(false)
    }
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setRazorpayLoaded(true)}
        onError={() => {
          console.error("Failed to load Razorpay script")
          alert("Failed to load payment gateway. Please refresh the page.")
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-balance">Complete Your AgroRent Payment</h1>
            <p className="text-lg text-muted-foreground">Pay securely for your equipment rental</p>
          </div>

          <Card className="shadow-xl border-2">
            <CardHeader className="space-y-2 pb-6">
              <CardTitle className="text-2xl">Payment Details</CardTitle>
              <CardDescription className="text-base">Review your order and proceed with secure payment</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3">
                  <span className="text-muted-foreground font-medium">Equipment:</span>
                  <span className="font-semibold text-lg">{EQUIPMENT_NAME}</span>
                </div>

                <Separator />

                <div className="flex items-center justify-between py-3">
                  <span className="text-muted-foreground font-medium">Total Amount:</span>
                  <span className="font-bold text-2xl text-primary">₹{AMOUNT}</span>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg p-4">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <span>Secure payment powered by Razorpay</span>
              </div>

              <Button
                onClick={startPayment}
                disabled={isLoading || !razorpayLoaded}
                size="lg"
                className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : !razorpayLoaded ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Loading Payment Gateway...
                  </>
                ) : (
                  "Pay Securely with Razorpay"
                )}
              </Button>

              {(RAZORPAY_KEY_ID === "YOUR_KEY_ID" || BACKEND_URL === "YOUR_BACKEND_URL") && (
                <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-semibold text-destructive">Configuration Required</p>
                  <p className="text-xs text-muted-foreground">
                    Please update RAZORPAY_KEY_ID and BACKEND_URL in the payment page code before going live.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground space-y-1">
            <p>Need help? Contact support@agrorent.com</p>
            <p className="text-xs">All payments are secure and encrypted</p>
          </div>
        </div>
      </div>
    </>
  )
}
