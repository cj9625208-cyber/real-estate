"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

export default function BuyerPage() {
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
                        <CardTitle>Find Your Dream Home</CardTitle>
                        <CardDescription>
                            Let us know what you're looking for and we'll send you curated listings.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label htmlFor="budget" className="text-sm font-medium">Budget Range</label>
                                <Input id="budget" placeholder="$300k - $500k" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="areas" className="text-sm font-medium">Preferred Areas</label>
                                <Input id="areas" placeholder="Downtown, Suburbs, etc." required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                                <Input id="email" type="email" placeholder="you@example.com" required />
                            </div>
                            <Button type="submit" className="w-full">
                                Start My Search
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
