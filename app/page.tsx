import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Building2, ArrowRight } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Building2 className="h-6 w-6" />
            <span>EstateFlow</span>
          </div>
          <nav>
            <Link href="/dashboard">
              <Button variant="ghost">Agent Login</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center gap-8">
        <div className="text-center space-y-4 max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            Find Your Perfect Real Estate Journey
          </h1>
          <p className="text-xl text-muted-foreground">
            Whether you're looking to sell your property or buy your first home, we're here to guide you every step of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl mt-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-6 w-6 text-primary" />
                I'm Selling
              </CardTitle>
              <CardDescription>
                Get the best value for your property with our expert market analysis and exposure.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/seller">
                <Button className="w-full group">
                  Start Selling
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-6 w-6 text-primary" />
                I'm Buying
              </CardTitle>
              <CardDescription>
                Discover your dream home with our curated listings and buyer support.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/buyer">
                <Button className="w-full group" variant="secondary">
                  Start Buying
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} EstateFlow. All rights reserved.
      </footer>
    </div>
  )
}
