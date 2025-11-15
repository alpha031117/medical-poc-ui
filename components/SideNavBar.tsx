'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

interface SideNavBarProps {
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
}

export default function SideNavBar({ isCollapsed, setIsCollapsed }: SideNavBarProps) {
  const pathname = usePathname()
  
  const isMedicalActive = pathname === '/medical'
  const isLiabilityActive = pathname === '/liability'

  return (
    <div 
      className={`fixed left-0 top-0 h-full bg-white/95 backdrop-blur-sm border-r border-gray-200 shadow-lg z-10 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-80'
      }`}
      onMouseEnter={() => setIsCollapsed(false)}
      onMouseLeave={() => setIsCollapsed(true)}
    >
      <div className={`p-8 ${isCollapsed ? 'p-4' : 'p-8'}`}>
        {/* Logo/Brand */}
        {!isCollapsed && (
          <div className="mb-12 mt-6">
            <h1 className="text-2xl font-bold text-gray-900">Medical POC</h1>
            <p className="text-sm text-gray-600 mt-1">Document Analysis Platform</p>
          </div>
        )}

        {/* Spacer for collapsed state */}
        {isCollapsed && <div className="mb-8"></div>}

        {/* Navigation Items */}
        <nav className="space-y-4">
          <Link
            href="/medical"
            className={`flex items-center ${isCollapsed ? 'justify-center p-3' : 'p-4'} rounded-2xl transition-all duration-300 group ${
              isMedicalActive && !isCollapsed
                ? 'bg-blue-50 border border-blue-200 shadow-sm'
                : 'hover:bg-gray-50'
            }`}
            title={isCollapsed ? 'Medical Summary' : ''}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isCollapsed ? '' : 'mr-4'} ${
              isMedicalActive 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-blue-100 text-blue-600 group-hover:bg-blue-200'
            }`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            {!isCollapsed && (
              <div className="flex-1">
                <h3 className={`font-semibold ${isMedicalActive ? 'text-blue-700' : 'text-gray-900'}`}>
                  Medical Summary
                </h3>
                <p className={`text-sm ${isMedicalActive ? 'text-blue-600' : 'text-gray-500'}`}>
                  Generate consensus reports
                </p>
              </div>
            )}
          </Link>

          <Link
            href="/liability"
            className={`flex items-center ${isCollapsed ? 'justify-center p-3' : 'p-4'} rounded-2xl transition-all duration-300 group ${
              isLiabilityActive && !isCollapsed
                ? 'bg-purple-50 border border-purple-200 shadow-sm'
                : 'hover:bg-gray-50'
            }`}
            title={isCollapsed ? 'Liability Report' : ''}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isCollapsed ? '' : 'mr-4'} ${
              isLiabilityActive 
                ? 'bg-purple-500 text-white shadow-md' 
                : 'bg-purple-100 text-purple-600 group-hover:bg-purple-200'
            }`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            {!isCollapsed && (
              <div className="flex-1">
                <h3 className={`font-semibold ${isLiabilityActive ? 'text-purple-700' : 'text-gray-900'}`}>
                  Liability Report
                </h3>
                <p className={`text-sm ${isLiabilityActive ? 'text-purple-600' : 'text-gray-500'}`}>
                  Generate liability analysis
                </p>
              </div>
            )}
          </Link>
        </nav>
      </div>
    </div>
  )
}
