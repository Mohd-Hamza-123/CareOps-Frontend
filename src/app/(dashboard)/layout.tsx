import React from 'react'
import { DashboardNavbar } from '@/components/Navbar'
import AuthProvider from '@/providers/AuthProvider'
import DashboardSkeleton from '@/components/Skeleton'

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider skeleton={<DashboardSkeleton />} redirectTo="/dashboard">
      <DashboardNavbar />
      {children}
    </AuthProvider>
  )
}