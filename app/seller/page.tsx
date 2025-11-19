"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

export default function SellerPage() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        // TODO: Handle form submission (e.g., send to API)
        alert("Form submitted! In production, this would send data to your backend.")
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <header className="border-b">
                <div className="container mx-auto px-4 h-16 flex items-center">
                    <Link href="/">
                        <Button variant="ghost" size="sm" className="gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center">
                <Card className="w-full max-w-lg">
                    <CardHeader>
                        <CardTitle>Sell Your Home</CardTitle>
                        <CardDescription>
                            Tell us about your property and we'll get back to you with a free market analysis.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label htmlFor="address" className="text-sm font-medium">Property Address</label>
                                <Input id="address" placeholder="123 Main St, City, State" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                                <Input id="email" type="email" placeholder="you@example.com" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                                <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
                            </div>
                            <Button type="submit" className="w-full">
                                Submit for Analysis
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
