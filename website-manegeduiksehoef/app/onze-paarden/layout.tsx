import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Onze Paarden | Manege Duikse Hoef',
  robots: {
    index: false,
    follow: false,
  },
}

export default function OnzePaardenLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
