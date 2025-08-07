// BACKEND INTEGRATION NEEDED:
// These types should match your backend API models exactly
// Consider using code generation tools like OpenAPI/Swagger
// to automatically generate TypeScript types from your API schema

export interface Incident {
  id: string
  title: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  category: string
  location: {
    lat: number
    lng: number
    address: string
  }
  reportedBy: string
  reportedAt: string
  upvotes: number
  status: "open" | "investigating" | "resolved"
  aiCategory?: string
  // BACKEND: Add additional fields as needed:
  // attachments?: string[]
  // assignedTo?: string
  // estimatedResolution?: string
  // priority?: number
  // tags?: string[]
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  // BACKEND: Add additional user fields:
  // role: "user" | "admin" | "authority"
  // verified: boolean
  // location?: { lat: number; lng: number }
  // preferences?: UserPreferences
}

// BACKEND: Additional types to implement:
//
// export interface CreateIncidentRequest {
//   title: string
//   description: string
//   severity: Incident['severity']
//   category: string
//   location: Incident['location']
//   attachments?: File[]
// }
//
// export interface UpdateIncidentRequest {
//   title?: string
//   description?: string
//   status?: Incident['status']
//   assignedTo?: string
// }
//
// export interface IncidentFilters {
//   severity?: Incident['severity'][]
//   category?: string[]
//   status?: Incident['status'][]
//   location?: { lat: number; lng: number; radius: number }
//   dateRange?: { start: string; end: string }
// }
//
// export interface AnalyticsData {
//   totalIncidents: number
//   criticalIncidents: number
//   resolvedIncidents: number
//   avgResponseTime: string
//   severityDistribution: { severity: string; count: number }[]
//   categoryDistribution: { category: string; count: number }[]
//   timelineData: { time: string; incidents: number }[]
//   heatmapData: { lat: number; lng: number; intensity: number }[]
// }
