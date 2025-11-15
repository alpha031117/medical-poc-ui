'use client'

import { useState } from 'react'
import SideNavBar from './SideNavBar'

interface AppLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
}

export default function AppLayout({ children, title, subtitle }: AppLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(true) // Default to collapsed

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <SideNavBar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      {/* Main content area */}
      <div className={`min-h-screen transition-all duration-300 ${
        isCollapsed ? 'ml-20' : 'ml-80'
      }`}>
        <div className="py-8 px-8">
          {/* Page header */}
          <div className="mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight">
              {title}
            </h1>
            <p className="text-lg text-gray-600 max-w-4xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Page content - Full width */}
          <div className="w-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
