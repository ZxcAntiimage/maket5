"use client"
import { ReduxProvider } from '@/store/providers'





export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
        <ReduxProvider>
          {children}
        </ReduxProvider>
  )
}