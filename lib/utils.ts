import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number, decimals = 2) {
  if (num === undefined || num === null) return "0"
  if (num >= 1000000) return (num / 1000000).toFixed(decimals) + "M"
  if (num >= 1000) return (num / 1000).toFixed(decimals) + "k"
  return num.toFixed(decimals)
}

export function formatTime(seconds: number) {
  if (!seconds || seconds < 0) return "00:00:00"
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  return `${h.toString().padStart(2, "0")}:${m
    .toString()
    .padStart(2, "0")}:${s.toString().padStart(2, "0")}`
}
