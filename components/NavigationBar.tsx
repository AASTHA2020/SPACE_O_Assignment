'use client'

import { memo, useCallback } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'

interface NavigationBarProps {
  currentDate: Date
  viewMode: 'assigned' | 'unassigned'
  setViewMode: (mode: 'assigned' | 'unassigned') => void
  timeSlotDuration: string
  setTimeSlotDuration: (duration: string) => void
  scheduleView: string
  setScheduleView: (view: string) => void
  onDateChange: (direction: 'prev' | 'next') => void
  onTodayClick: () => void
  activeTab: 'events' | 'team-view' | 'team-tracking'
  setActiveTab: (tab: 'events' | 'team-view' | 'team-tracking') => void
  statusFilter: string
  setStatusFilter: (status: string) => void
  teamFilter: string
  setTeamFilter: (team: string) => void
}

const NavigationBar = memo(function NavigationBar({
  currentDate,
  viewMode,
  setViewMode,
  timeSlotDuration,
  setTimeSlotDuration,
  scheduleView,
  setScheduleView,
  onDateChange,
  onTodayClick,
  activeTab,
  setActiveTab,
  statusFilter,
  setStatusFilter,
  teamFilter,
  setTeamFilter
}: NavigationBarProps) {
  const handleDateChange = useCallback((direction: 'prev' | 'next') => {
    onDateChange(direction)
  }, [onDateChange])

  const handleViewModeChange = useCallback((mode: 'assigned' | 'unassigned') => {
    setViewMode(mode)
  }, [setViewMode])

  const handleTabChange = useCallback((tab: 'events' | 'team-view' | 'team-tracking') => {
    setActiveTab(tab)
  }, [setActiveTab])

  const handleTodayClick = useCallback(() => {
    onTodayClick()
  }, [onTodayClick])

  const handleTimeSlotChange = useCallback((duration: string) => {
    setTimeSlotDuration(duration)
  }, [setTimeSlotDuration])

  const handleScheduleViewChange = useCallback((view: string) => {
    setScheduleView(view)
  }, [setScheduleView])

  return (
    <div className="bg-white">
      {/* Top Navigation - November 2024 with tabs */}
      <div className="border-b border-gray-200">
        <div className="flex items-center px-6 py-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleDateChange('prev')}
              className="p-1 text-gray-400 hover:text-gray-600"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">
              {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h1>
          </div>

          <div className="flex-1 flex justify-center space-x-8">
            <button
              onClick={() => handleTabChange('events')}
              className={`text-sm px-3 py-2 ${
                activeTab === 'events'
                  ? 'text-gray-900 border border-gray-300 rounded'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Events
            </button>
            <button
              onClick={() => handleTabChange('team-view')}
              className={`text-sm px-3 py-2 ${
                activeTab === 'team-view'
                  ? 'text-gray-900 border border-gray-300 rounded'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Team View
            </button>
            <button
              onClick={() => handleTabChange('team-tracking')}
              className={`text-sm px-3 py-2 ${
                activeTab === 'team-tracking'
                  ? 'text-gray-900 border border-gray-300 rounded'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Team Tracking
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Navigation - Controls */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center space-x-4">
            {/* Status Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Status</span>
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-sm bg-white text-gray-900 pr-6 appearance-none border-none outline-none"
                >
                  <option value="all">All</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-500 absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Team Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Team</span>
              <div className="relative">
                <select
                  value={teamFilter}
                  onChange={(e) => setTeamFilter(e.target.value)}
                  className="text-sm bg-white text-gray-900 pr-6 appearance-none border-none outline-none"
                >
                  <option value="all">All</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-500 absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            {/* Time Duration, Day View, and Today Button grouped together */}
            <div className="flex items-center space-x-4 pr-12 ">
              {/* Time Duration */}
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <select className="text-sm bg-white text-gray-900 pr-6 appearance-none border-none outline-none">
                    <option>1 hour</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Day View */}
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <select className="text-sm bg-white text-gray-900 pr-6 appearance-none border-none outline-none">
                    <option>Day</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Today Button */}
              <button
                onClick={handleTodayClick}
                className="px-3 py-1 text-sm text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50"
              >
                Today
              </button>
            </div>

            {/* Assigned/Unassigned Toggle */}
            <div className="flex items-center space-x-4 pl-12">
              <button
                onClick={() => handleViewModeChange('assigned')}
                className={`text-sm text-gray-700 px-3 py-1 ${viewMode === 'assigned' ? 'border border-gray-300 rounded' : ''}`}
              >
                Assigned
              </button>
              <button
                onClick={() => handleViewModeChange('unassigned')}
                className={`text-sm text-gray-700 px-3 py-1 ${viewMode === 'unassigned' ? 'border border-gray-300 rounded' : ''}`}
              >
                Unassigned
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

export default NavigationBar 