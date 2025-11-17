import './globals.css'

export const metadata = {
  title: 'Foodbond - Dashboard',
  description: 'Food Delivery Ecommerce Backend',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}