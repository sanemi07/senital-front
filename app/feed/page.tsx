import { FeedView } from "@/components/feed-view"

export default function FeedPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Incident Feed</h1>
          <p className="text-muted-foreground mt-1">Latest incidents reported in your area</p>
        </div>

        <FeedView />
      </div>
    </div>
  )
}
