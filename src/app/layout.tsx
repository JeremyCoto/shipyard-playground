import type { Metadata, Viewport } from "next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import type { ReactNode } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Focus",
  description: "Today's tasks, a pomodoro timer and how the day is going.",
}

export const viewport: Viewport = { themeColor: "#0d1117" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
