import './globals.css'

export const metadata = {
  title: 'eRPH KPM Guest Dashboard',
  description: 'A neumorphic guest dashboard built with Next.js and Tailwind CSS',
}

interface LayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        {/* Import globals.css here */}
      </head>
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  )
}