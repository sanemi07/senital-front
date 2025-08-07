"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { mockIncidents } from "@/lib/mock-data"
import { getSeverityColor, formatTimeAgo } from "@/lib/utils"
import { MapPin, Clock, User, TrendingUp, AlertCircle, Share2, Flag, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// BACKEND INTEGRATION NEEDED:
// - GET request to /api/incidents/{id} for incident details
// - PUT request to /api/incidents/{id}/upvote for upvote functionality
// - GET request to /api/incidents/{id}/comments for comments
// - POST request to /api/incidents/{id}/comments for new comments
// - WebSocket connection for real-time updates
// - GET request to /api/incidents/related for related incidents
// - User authentication for upvote/comment permissions
// - Real-time status updates from authorities
// - Share functionality with dynamic metadata

export default function IncidentDetailPage() {
  const params = useParams()
  const { toast } = useToast()
  const [upvoted, setUpvoted] = useState(false)

  const incident = mockIncidents.find((i) => i.id === params.id)

  if (!incident) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Incident Not Found</h1>
          <p className="text-muted-foreground">The incident you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const handleUpvote = () => {
    // BACKEND INTEGRATION NEEDED:
    // - PUT request to /api/incidents/{id}/upvote
    // - Handle authentication check
    // - Optimistic UI update
    // - Real-time broadcast to other users

    setUpvoted(!upvoted)
    toast({
      title: upvoted ? "Upvote Removed" : "Incident Upvoted",
      description: upvoted ? "Your upvote has been removed." : "Thank you for confirming this incident.",
    })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast({
      title: "Link Copied",
      description: "Incident link has been copied to clipboard.",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold mb-3">{incident.title}</h1>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <Badge variant="outline" className={`${getSeverityColor(incident.severity)} font-medium`}>
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {incident.severity.toUpperCase()}
                      </Badge>
                      {incident.aiCategory && <Badge variant="secondary">AI: {incident.aiCategory}</Badge>}
                      <Badge variant={incident.status === "resolved" ? "default" : "secondary"}>
                        {incident.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" onClick={handleShare}>
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Flag className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">{incident.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">{incident.location.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Reported by</p>
                      <p className="text-sm text-muted-foreground">{incident.reportedBy}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Reported</p>
                      <p className="text-sm text-muted-foreground">{formatTimeAgo(incident.reportedAt)}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <AlertCircle className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Category</p>
                      <p className="text-sm text-muted-foreground">{incident.category}</p>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="flex items-center justify-between">
                  <Button
                    variant={upvoted ? "default" : "outline"}
                    onClick={handleUpvote}
                    className="flex items-center space-x-2"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>{incident.upvotes + (upvoted ? 1 : 0)} Upvotes</span>
                  </Button>

                  <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                    <MessageCircle className="w-4 h-4" />
                    <span>Comment</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <CardTitle>Updates & Comments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-sm">System Update</span>
                      <span className="text-xs text-muted-foreground">2 hours ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Incident has been escalated to the appropriate authorities. Response team dispatched.
                    </p>
                  </div>

                  <div className="border-l-4 border-gray-300 pl-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-sm">Jane Smith</span>
                      <span className="text-xs text-muted-foreground">3 hours ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      I can confirm this incident. Traffic is completely blocked in both directions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Map */}
            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 200 150">
                      <defs>
                        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>
                  <div className="relative">
                    <div
                      className={`w-6 h-6 rounded-full ${getSeverityColor(incident.severity).includes("red") ? "bg-red-600" : getSeverityColor(incident.severity).includes("orange") ? "bg-orange-600" : getSeverityColor(incident.severity).includes("amber") ? "bg-amber-500" : "bg-green-600"} border-2 border-white shadow-lg`}
                    />
                    <div
                      className={`absolute -inset-1 rounded-full ${getSeverityColor(incident.severity).includes("red") ? "bg-red-600" : getSeverityColor(incident.severity).includes("orange") ? "bg-orange-600" : getSeverityColor(incident.severity).includes("amber") ? "bg-amber-500" : "bg-green-600"} opacity-25 animate-ping`}
                    />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-3">{incident.location.address}</p>
              </CardContent>
            </Card>

            {/* Related Incidents */}
            <Card>
              <CardHeader>
                <CardTitle>Related Incidents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockIncidents
                    .filter((i) => i.id !== incident.id && i.category === incident.category)
                    .slice(0, 3)
                    .map((relatedIncident) => (
                      <div key={relatedIncident.id} className="border rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-1 line-clamp-2">{relatedIncident.title}</h4>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{formatTimeAgo(relatedIncident.reportedAt)}</span>
                          <Badge variant="outline" className="text-xs">
                            {relatedIncident.severity}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
