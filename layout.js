import '../styles/globals.css'

export const metadata = {
  title: 'RevoStop - Website Designing & Digital Marketing',
  description: 'Creative Web Design and Digital Marketing Agency',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  )
}
