import './globals.css'

export const metadata = {
  title: 'Civic Issue Feed',
  description: 'Report and track civic issues in your community',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
