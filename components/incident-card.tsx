// BACKEND INTEGRATION NEEDED:
// - PUT request to /api/incidents/{id}/upvote for upvote functionality
// - Real-time upvote count updates
// - User authentication check for upvote permissions
// - Optimistic UI updates for better UX

import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Incident } from "@/lib/types"
import { getSeverityColor, formatTimeAgo } from "@/lib/utils"
import { MapPin, Clock, TrendingUp, User, AlertCircle } from "lucide-react"

interface IncidentCardProps {
  incident: Incident
}

export function IncidentCard({ incident }: IncidentCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Link href={`/incident/${incident.id}`}>
              <h3 className="font-semibold text-lg hover:text-blue-600 transition-colors cursor-pointer line-clamp-2">
                {incident.title}
              </h3>
            </Link>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant="outline" className={`${getSeverityColor(incident.severity)} text-xs font-medium`}>
                <AlertCircle className="w-3 h-3 mr-1" />
                {incident.severity.toUpperCase()}
              </Badge>
              {incident.aiCategory && (
                <Badge variant="secondary" className="text-xs">
                  AI: {incident.aiCategory}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{incident.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span className="truncate">{incident.location.address}</span>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>{incident.reportedBy}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{formatTimeAgo(incident.reportedAt)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" className="flex items-center space-x-1 bg-transparent">
              <TrendingUp className="w-4 h-4" />
              <span>{incident.upvotes}</span>
            </Button>
            <Badge variant={incident.status === "resolved" ? "default" : "secondary"} className="text-xs">
              {incident.status}
            </Badge>
          </div>

          <Link href={`/incident/${incident.id}`}>
            <Button variant="ghost" size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
