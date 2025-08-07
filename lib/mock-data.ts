import type { Incident } from "./types"

// BACKEND INTEGRATION NEEDED:
// This file contains mock data and should be replaced with actual API calls
// - Replace with API service functions
// - Implement data fetching with proper error handling
// - Add TypeScript interfaces that match backend models
// - Implement caching strategy for frequently accessed data
// - Add real-time data synchronization

export const mockIncidents: Incident[] = [
  {
    id: "1",
    title: "Water Main Break on Oak Street",
    description: "Large water main break causing flooding and road closure. Multiple vehicles stranded.",
    severity: "critical",
    category: "Infrastructure",
    location: {
      lat: 40.7128,
      lng: -74.006,
      address: "123 Oak Street, New York, NY",
    },
    reportedBy: "John Doe",
    reportedAt: "2024-01-15T10:30:00Z",
    upvotes: 24,
    status: "investigating",
    aiCategory: "Infrastructure Failure",
  },
  {
    id: "2",
    title: "Traffic Light Malfunction",
    description: "Traffic light at Main St and 5th Ave is stuck on red in all directions.",
    severity: "high",
    category: "Traffic",
    location: {
      lat: 40.7589,
      lng: -73.9851,
      address: "Main St & 5th Ave, New York, NY",
    },
    reportedBy: "Jane Smith",
    reportedAt: "2024-01-15T09:15:00Z",
    upvotes: 12,
    status: "open",
    aiCategory: "Traffic Control",
  },
  {
    id: "3",
    title: "Suspicious Package",
    description: "Unattended package left near the subway entrance. Authorities have been notified.",
    severity: "high",
    category: "Security",
    location: {
      lat: 40.7505,
      lng: -73.9934,
      address: "Times Square Subway, New York, NY",
    },
    reportedBy: "Mike Johnson",
    reportedAt: "2024-01-15T08:45:00Z",
    upvotes: 8,
    status: "investigating",
    aiCategory: "Security Threat",
  },
  {
    id: "4",
    title: "Power Outage in Downtown",
    description: "Multiple blocks experiencing power outage. Traffic lights and street lights affected.",
    severity: "medium",
    category: "Utilities",
    location: {
      lat: 40.7282,
      lng: -74.0776,
      address: "Downtown Financial District, New York, NY",
    },
    reportedBy: "Sarah Wilson",
    reportedAt: "2024-01-15T07:20:00Z",
    upvotes: 18,
    status: "resolved",
    aiCategory: "Power Grid",
  },
  {
    id: "5",
    title: "Road Construction Delay",
    description: "Unexpected road construction causing significant delays during rush hour.",
    severity: "low",
    category: "Traffic",
    location: {
      lat: 40.7614,
      lng: -73.9776,
      address: "Broadway & 42nd St, New York, NY",
    },
    reportedBy: "Tom Brown",
    reportedAt: "2024-01-15T06:30:00Z",
    upvotes: 5,
    status: "open",
    aiCategory: "Traffic Disruption",
  },
]

// BACKEND API SERVICE FUNCTIONS TO IMPLEMENT:
//
export async function fetchIncidents(filters?: any): Promise<Incident[]> {
  // GET /api/incidents
  throw new Error("Not implemented")
}

export async function fetchIncidentById(id: string): Promise<Incident> {
  // GET /api/incidents/{id}
  throw new Error("Not implemented")
}

export async function createIncident(incident: any): Promise<Incident> {
  // POST /api/incidents
  throw new Error("Not implemented")
}

export async function updateIncident(id: string, updates: any): Promise<Incident> {
  // PUT /api/incidents/{id}
  throw new Error("Not implemented")
}

export async function upvoteIncident(id: string): Promise<void> {
  // PUT /api/incidents/{id}/upvote
  throw new Error("Not implemented")
}

export async function fetchAnalytics(): Promise<any> {
  // GET /api/analytics
  throw new Error("Not implemented")
}
