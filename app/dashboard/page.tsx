import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Users, DollarSign } from "lucide-react"

export default function DashboardPage() {
    // Mock data for demonstration
    const leads = [
        { id: 1, type: "Seller", name: "John Doe", detail: "123 Maple Ave", status: "New", date: "2023-10-27" },
        { id: 2, type: "Buyer", name: "Jane Smith", detail: "$450k - $500k", status: "Contacted", date: "2023-10-26" },
        { id: 3, type: "Seller", name: "Robert Johnson", detail: "456 Oak Ln", status: "Pending", date: "2023-10-25" },
        { id: 4, type: "Buyer", name: "Emily Davis", detail: "Downtown Condo", status: "New", date: "2023-10-24" },
    ]

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <header className="border-b">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl">Agent Dashboard</div>
                    <Link href="/">
                        <Button variant="ghost" size="sm" className="gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12</div>
                            <p className="text-xs text-muted-foreground">+2 from last week</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Sellers</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">5</div>
                            <p className="text-xs text-muted-foreground">+1 from last week</p>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Leads</CardTitle>
                        <CardDescription>
                            You have {leads.filter(l => l.status === 'New').length} new leads to review.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {leads.map((lead) => (
                                <div
                                    key={lead.id}
                                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                                >
                                    <div className="space-y-1">
                                        <p className="font-medium leading-none">{lead.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {lead.type} • {lead.detail}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className={`text-sm px-2 py-1 rounded-full ${lead.status === 'New' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                                                lead.status === 'Contacted' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                                                    'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                                            }`}>
                                            {lead.status}
                                        </div>
                                        <div className="text-sm text-muted-foreground">{lead.date}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
