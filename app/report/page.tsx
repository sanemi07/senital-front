"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Camera, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ReportPage() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    severity: "",
    category: "",
    location: "",
    coordinates: { lat: 0, lng: 0 },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // BACKEND INTEGRATION NEEDED:
    // - POST request to /api/incidents endpoint
    // - File upload handling for attachments (images/videos)
    // - Geolocation validation and reverse geocoding
    // - User authentication verification
    // - Input validation and sanitization
    // - AI-powered category suggestion based on description
    // - Duplicate incident detection
    // - Email/SMS notifications to relevant authorities
    // - Real-time broadcast to other users in the area

    toast({
      title: "Incident Reported",
      description: "Your incident has been successfully reported and is being reviewed.",
    })
    console.log("Report submitted:", formData)
  }

  const handleLocationPick = () => {
    // BACKEND INTEGRATION NEEDED:
    // - Geolocation API to get user's current position
    // - Reverse geocoding to convert coordinates to address
    // - Map integration for manual location selection
    // - Location validation and verification

    setFormData({
      ...formData,
      location: "123 Main Street, New York, NY",
      coordinates: { lat: 40.7128, lng: -74.006 },
    })
    toast({
      title: "Location Selected",
      description: "Location has been set to your current position.",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Report Incident</h1>
          <p className="text-muted-foreground mt-1">Help your community by reporting incidents in real-time</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Incident Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Incident Title *</Label>
                <Input
                  id="title"
                  placeholder="Brief description of the incident"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed information about the incident"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="severity">Severity *</Label>
                  <Select onValueChange={(value) => setFormData({ ...formData, severity: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select severity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="traffic">Traffic</SelectItem>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="utilities">Utilities</SelectItem>
                      <SelectItem value="weather">Weather</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <div className="flex space-x-2">
                  <Input
                    id="location"
                    placeholder="Enter address or location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleLocationPick}
                    className="flex items-center space-x-2 bg-transparent"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Pick</span>
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Attachments (Optional)</Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <Camera className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">Upload photos or videos of the incident</p>
                  <Button variant="outline" size="sm">
                    Choose Files
                  </Button>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button type="submit" className="flex-1">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Report
                </Button>
                <Button type="button" variant="outline">
                  Save Draft
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
