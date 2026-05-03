import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt A/B Splitter — Split Test AI Prompts with Auto Winner Detection',
  description: 'Run A/B tests on prompt variations, measure response quality, and auto-promote winning versions. Built for AI teams optimizing prompt performance.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c34b5fcc-d975-45ef-8b03-df8a9c28b684"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
