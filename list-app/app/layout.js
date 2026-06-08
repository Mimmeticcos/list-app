import './globals.css'

export const metadata = {
  title: 'List Manager',
  description: 'A simple dynamic list manager built with Next.js and React',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
