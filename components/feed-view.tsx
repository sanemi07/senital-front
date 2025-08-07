// BACKEND INTEGRATION NEEDED:
// - GET request to /api/incidents endpoint with pagination
// - Real-time updates via WebSocket or Server-Sent Events
// - Infinite scroll or pagination implementation
// - Filtering and sorting options (by date, severity, category, location)
// - Search functionality
// - User-specific incident preferences

import { mockIncidents } from "@/lib/mock-data"
import { IncidentCard } from "@/components/incident-card"

export function FeedView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockIncidents.map((incident) => (
          <IncidentCard key={incident.id} incident={incident} />
        ))}
      </div>
    </div>
  )
}
