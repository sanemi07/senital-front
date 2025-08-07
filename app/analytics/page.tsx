"use client"

// BACKEND INTEGRATION NEEDED:
// - GET request to /api/analytics/overview for key metrics
// - GET request to /api/analytics/severity for severity distribution
// - GET request to /api/analytics/categories for category breakdown
// - GET request to /api/analytics/timeline for time-based data
// - GET request to /api/analytics/heatmap for geographic/temporal heatmap
// - Real-time data updates for live dashboard
// - Date range filtering and custom time periods
// - Export functionality for reports
// - Role-based access control for sensitive analytics
// - Caching strategy for performance optimization

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockIncidents } from "@/lib/mock-data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { AlertTriangle, Clock, CheckCircle, Activity } from "lucide-react"

const severityData = [
  { name: "Critical", value: mockIncidents.filter((i) => i.severity === "critical").length, color: "#dc2626" },
  { name: "High", value: mockIncidents.filter((i) => i.severity === "high").length, color: "#ea580c" },
  { name: "Medium", value: mockIncidents.filter((i) => i.severity === "medium").length, color: "#f59e0b" },
  { name: "Low", value: mockIncidents.filter((i) => i.severity === "low").length, color: "#16a34a" },
]

const categoryData = [
  { name: "Traffic", incidents: mockIncidents.filter((i) => i.category === "Traffic").length },
  { name: "Infrastructure", incidents: mockIncidents.filter((i) => i.category === "Infrastructure").length },
  { name: "Security", incidents: mockIncidents.filter((i) => i.category === "Security").length },
  { name: "Utilities", incidents: mockIncidents.filter((i) => i.category === "Utilities").length },
]

const timelineData = [
  { time: "6 AM", incidents: 2 },
  { time: "9 AM", incidents: 5 },
  { time: "12 PM", incidents: 3 },
  { time: "3 PM", incidents: 7 },
  { time: "6 PM", incidents: 4 },
  { time: "9 PM", incidents: 1 },
]

export default function AnalyticsPage() {
  const totalIncidents = mockIncidents.length
  const criticalIncidents = mockIncidents.filter((i) => i.severity === "critical").length
  const resolvedIncidents = mockIncidents.filter((i) => i.status === "resolved").length
  const avgResponseTime = "2.5 hours"

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Insights and trends from incident reports</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalIncidents}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Incidents</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{criticalIncidents}</div>
              <p className="text-xs text-muted-foreground">-5% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{resolvedIncidents}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((resolvedIncidents / totalIncidents) * 100)}% resolution rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgResponseTime}</div>
              <p className="text-xs text-muted-foreground">-15 min from last month</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Severity Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Incidents by Severity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={severityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Incidents by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="incidents" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Timeline Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Incidents Timeline (Today)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="incidents" stroke="#2563eb" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>Incident Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {/* Days of the week */}
              <div className="text-xs font-medium text-center py-2">Mon</div>
              <div className="text-xs font-medium text-center py-2">Tue</div>
              <div className="text-xs font-medium text-center py-2">Wed</div>
              <div className="text-xs font-medium text-center py-2">Thu</div>
              <div className="text-xs font-medium text-center py-2">Fri</div>
              <div className="text-xs font-medium text-center py-2">Sat</div>
              <div className="text-xs font-medium text-center py-2">Sun</div>

              {/* Heatmap cells */}
              {Array.from({ length: 28 }, (_, i) => {
                const intensity = Math.floor(Math.random() * 4)
                const intensityClasses = [
                  "bg-gray-100 dark:bg-gray-800",
                  "bg-blue-200 dark:bg-blue-900",
                  "bg-blue-400 dark:bg-blue-700",
                  "bg-blue-600 dark:bg-blue-500",
                ]
                return (
                  <div
                    key={i}
                    className={`h-8 rounded ${intensityClasses[intensity]} flex items-center justify-center text-xs font-medium`}
                  >
                    {Math.floor(Math.random() * 10)}
                  </div>
                )
              })}
            </div>
            <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
              <span>Less</span>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-gray-100 dark:bg-gray-800 rounded"></div>
                <div className="w-3 h-3 bg-blue-200 dark:bg-blue-900 rounded"></div>
                <div className="w-3 h-3 bg-blue-400 dark:bg-blue-700 rounded"></div>
                <div className="w-3 h-3 bg-blue-600 dark:bg-blue-500 rounded"></div>
              </div>
              <span>More</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
