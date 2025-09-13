
import './globals.css'

export const metadata = {
  title: 'Demo Task 1',
  description: 'Converted from static HTML to Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
