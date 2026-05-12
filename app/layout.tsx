import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Invoice Tax Compliance Checker',
  description: 'Validate invoice tax compliance across states and countries. Flag missing tax IDs, incorrect rates, and jurisdiction issues in your Stripe invoices.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9b8669bc-9635-4810-b95f-d7d5b5d7eb51"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
