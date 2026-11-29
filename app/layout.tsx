import type { Metadata } from "next"
import { Inter, Montserrat, Source_Serif_4 } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
})

// Used for the name in the hero and header
const montserrat = Montserrat({ subsets: ["latin"], weight: ["700"], variable: "--font-display", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://hasanjakir.github.io"),
  title: "Jakir Hasan — Power Electronics Researcher",
  description:
    "Jakir Hasan is a PhD student at the Spellman High Voltage Power Electronics Lab, Stony Brook University, working on power electronics, electric machines and motor drives.",
  openGraph: {
    title: "Jakir Hasan — Power Electronics Researcher",
    description: "PhD student at the Spellman High Voltage Power Electronics Lab, Stony Brook University.",
    url: "https://hasanjakir.github.io",
    type: "website",
    images: ["/images/profile.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${sourceSerif.variable} ${montserrat.variable}`}>
      <body className="min-h-screen font-sans text-[16px] leading-relaxed antialiased sm:text-[17px]">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
