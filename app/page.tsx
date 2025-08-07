"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MapView } from "@/components/map-view"
import { FeedView } from "@/components/feed-view"
import { Map, List } from "lucide-react"

export default function HomePage() {
  const [view, setView] = useState<"map" | "feed">("map")

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Incident Dashboard</h1>
            <p className="text-muted-foreground mt-1">Real-time incident monitoring and reporting</p>
          </div>

          <div className="flex items-center space-x-2 bg-muted p-1 rounded-lg">
            <Button
              variant={view === "map" ? "default" : "ghost"}
              size="sm"
              onClick={() => setView("map")}
              className="flex items-center space-x-2"
            >
              <Map className="w-4 h-4" />
              <span>Map</span>
            </Button>
            <Button
              variant={view === "feed" ? "default" : "ghost"}
              size="sm"
              onClick={() => setView("feed")}
              className="flex items-center space-x-2"
            >
              <List className="w-4 h-4" />
              <span>Feed</span>
            </Button>
          </div>
        </div>

        {view === "map" ? <MapView /> : <FeedView />}
      </div>
    </div>
  )
}
