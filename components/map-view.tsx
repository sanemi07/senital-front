"use client"

// BACKEND INTEGRATION NEEDED:
// - GET request to /api/incidents endpoint for real-time incident data
// - WebSocket connection for live incident updates
// - Geolocation API integration for user's current location
// - Real map integration (Google Maps, Mapbox, or OpenStreetMap)
// - Incident filtering by location radius, severity, category
// - Pagination or infinite scroll for large datasets
// - Real-time marker updates when incidents are resolved/updated

import { mockIncidents } from "@/lib/mock-data"
import { getSeverityDotColor } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, TrendingUp } from "lucide-react"
import Link from "next/link"

export function MapView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Container */}
      <div className="lg:col-span-2">
        <Card className="h-[600px]">
          <CardContent className="p-0 h-full">
            <div className="relative h-full bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 rounded-lg overflow-hidden">
              {/* Mock Map Background */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 400 300">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Map Markers */}
              {mockIncidents.map((incident, index) => (
                <Link
                  key={incident.id}
                  href={`/incident/${incident.id}`}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform cursor-pointer"
                  style={{
                    left: `${20 + ((index * 15) % 60)}%`,
                    top: `${20 + ((index * 20) % 60)}%`,
                  }}
                >
                  <div className="relative">
                    <div
                      className={`w-4 h-4 rounded-full ${getSeverityDotColor(incident.severity)} border-2 border-white shadow-lg`}
                    />
                    <div
                      className={`absolute -inset-1 rounded-full ${getSeverityDotColor(incident.severity)} opacity-25 animate-ping`}
                    />
                  </div>
                </Link>
              ))}

              {/* Map Controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <div className="bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <h3 className="font-semibold text-sm mb-2">Severity Legend</h3>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-3 h-3 rounded-full bg-red-600" />
                      <span>Critical</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-3 h-3 rounded-full bg-orange-600" />
                      <span>High</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <span>Medium</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-3 h-3 rounded-full bg-green-600" />
                      <span>Low</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Incident List Sidebar */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Incidents</h2>
        <div className="space-y-3 max-h-[600px] overflow-y-auto">
          {mockIncidents.slice(0, 5).map((incident) => (
            <Link key={incident.id} href={`/incident/${incident.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-sm line-clamp-2">{incident.title}</h3>
                    <Badge
                      variant="outline"
                      className={getSeverityDotColor(incident.severity).replace("bg-", "border-") + " text-xs"}
                    >
                      {incident.severity}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{incident.location.address.split(",")[0]}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>2h ago</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">{incident.category}</span>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <TrendingUp className="w-3 h-3" />
                      <span>{incident.upvotes}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
