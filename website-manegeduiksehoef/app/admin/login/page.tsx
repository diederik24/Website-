'use client'

import { Suspense } from 'react'
import AdminLoginForm from './LoginForm'

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-600">Laden...</div>}>
      <AdminLoginForm />
    </Suspense>
  )
}
