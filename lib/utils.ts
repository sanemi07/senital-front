import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getSeverityColor(severity: string) {
  switch (severity) {
    case "critical":
      return "text-red-600 bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
    case "high":
      return "text-orange-600 bg-orange-50 border-orange-200 dark:bg-orange-950 dark:border-orange-800"
    case "medium":
      return "text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800"
    case "low":
      return "text-green-600 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
    default:
      return "text-gray-600 bg-gray-50 border-gray-200 dark:bg-gray-950 dark:border-gray-800"
  }
}

export function getSeverityDotColor(severity: string) {
  switch (severity) {
    case "critical":
      return "bg-red-600"
    case "high":
      return "bg-orange-600"
    case "medium":
      return "bg-amber-500"
    case "low":
      return "bg-green-600"
    default:
      return "bg-gray-600"
  }
}

export function formatTimeAgo(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) {
    return "Just now"
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60)
    return `${minutes}m ago`
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600)
    return `${hours}h ago`
  } else {
    const days = Math.floor(diffInSeconds / 86400)
    return `${days}d ago`
  }
}
