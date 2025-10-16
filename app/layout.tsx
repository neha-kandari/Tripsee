import type { Metadata } from 'next'
import './globals.css'
import ContactPopup from './components/ContactPopup'
import { AuthProvider } from '@/contexts/AuthContext'
import PerformanceMonitor from './components/PerformanceMonitor'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'Tripsee - Your Travel Adventure',
  description: 'Discover amazing destinations and create unforgettable memories with our curated travel experiences',
  icons: {
    icon: [
      { url: '/assets/flaticon.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/flaticon.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/assets/flaticon.png',
    apple: [
      { url: '/assets/flaticon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/flaticon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/flaticon.png" />
        <link rel="shortcut icon" href="/assets/flaticon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/flaticon.png" />
      </head>
      <body>
        <AuthProvider>
          {children}
          <ContactPopup />
          <PerformanceMonitor />
        </AuthProvider>
        <Script
          id="sw-register"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              // Only register service worker in production
              if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && 'serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
} 