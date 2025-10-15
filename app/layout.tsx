import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AIChatWidget } from "@/components/ai-chat-widget"

export const metadata: Metadata = {
  title: "MARTSTEC Ltd. - Creative Digital Solutions",
  description: "Empowering Communities, Bridging Cultures, One Solution at a Time. Headquartered in Nairobi, Kenya.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <AIChatWidget />
        <Analytics />
      </body>
    </html>
  )
}
