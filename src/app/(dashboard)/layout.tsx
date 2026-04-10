import React from 'react'
import { DashboardNavbar } from '@/components/Navbar'

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <DashboardNavbar />
      {children}
    </div>
  )
}
