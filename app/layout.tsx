import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TaxSort AI — AI Receipt Categorizer for Freelancers',
  description: 'Automatically categorize your freelance receipts into IRS tax deduction categories. Save hours at tax time. Upload receipts, AI does the rest.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f3a8d6a3-b8dd-43a7-9183-caa93c495bc4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
