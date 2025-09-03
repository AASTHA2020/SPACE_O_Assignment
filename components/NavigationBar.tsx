'use client'

import { memo, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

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
        <div className="flex items-center justify-between px-6 py-4">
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

          <div className="flex space-x-8">
            <button
              onClick={() => handleTabChange('events')}
              className={`text-sm pb-4 ${
                activeTab === 'events'
                  ? 'text-blue-600 font-medium border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Events
            </button>
            <button
              onClick={() => handleTabChange('team-view')}
              className={`text-sm pb-4 ${
                activeTab === 'team-view'
                  ? 'text-blue-600 font-medium border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Team View
            </button>
            <button
              onClick={() => handleTabChange('team-tracking')}
              className={`text-sm pb-4 ${
                activeTab === 'team-tracking'
                  ? 'text-blue-600 font-medium border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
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
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1 bg-white text-gray-900 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all" className="text-gray-900 bg-white">All</option>
                <option value="assigned" className="text-gray-900 bg-white">Assigned</option>
                <option value="unassigned" className="text-gray-900 bg-white">Unassigned</option>
                <option value="completed" className="text-gray-900 bg-white">Completed</option>
                <option value="in-progress" className="text-gray-900 bg-white">In Progress</option>
              </select>
            </div>

            {/* Team Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Team</span>
              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1 bg-white text-gray-900 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all" className="text-gray-900 bg-white">All Members</option>
                <option value="member-1" className="text-gray-900 bg-white">Member 1</option>
                <option value="member-2" className="text-gray-900 bg-white">Member 2</option>
                <option value="member-3" className="text-gray-900 bg-white">Member 3</option>
                <option value="member-4" className="text-gray-900 bg-white">Member 4</option>
                <option value="member-5" className="text-gray-900 bg-white">Member 5</option>
                <option value="member-6" className="text-gray-900 bg-white">Member 6</option>
                <option value="member-7" className="text-gray-900 bg-white">Member 7</option>
                <option value="member-8" className="text-gray-900 bg-white">Member 8</option>
                <option value="member-9" className="text-gray-900 bg-white">Member 9</option>
                <option value="member-10" className="text-gray-900 bg-white">Member 10</option>
                <option value="member-11" className="text-gray-900 bg-white">Member 11</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Time Duration */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">{timeSlotDuration}</span>
              <select
                value={timeSlotDuration}
                onChange={(e) => handleTimeSlotChange(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1 bg-white text-gray-900 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="15 minutes" className="text-gray-900 bg-white">15 minutes</option>
                <option value="30 minutes" className="text-gray-900 bg-white">30 minutes</option>
                <option value="45 minutes" className="text-gray-900 bg-white">45 minutes</option>
                <option value="1 hour" className="text-gray-900 bg-white">1 hour</option>
                <option value="1.5 hours" className="text-gray-900 bg-white">1.5 hours</option>
                <option value="2 hours" className="text-gray-900 bg-white">2 hours</option>
                <option value="3 hours" className="text-gray-900 bg-white">3 hours</option>
                <option value="4 hours" className="text-gray-900 bg-white">4 hours</option>
                <option value="6 hours" className="text-gray-900 bg-white">6 hours</option>
                <option value="8 hours" className="text-gray-900 bg-white">8 hours</option>
              </select>
            </div>

            {/* Day View */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">{scheduleView}</span>
              <select
                value={scheduleView}
                onChange={(e) => handleScheduleViewChange(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1 bg-white text-gray-900 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Day" className="text-gray-900 bg-white">Day View</option>
                <option value="Week" className="text-gray-900 bg-white">Week View</option>
                <option value="Month" className="text-gray-900 bg-white">Month View</option>
                <option value="Timeline" className="text-gray-900 bg-white">Timeline View</option>
                <option value="Calendar" className="text-gray-900 bg-white">Calendar View</option>
              </select>
            </div>

            {/* Today Button */}
            <button
              onClick={handleTodayClick}
              className="text-sm text-gray-700 hover:text-gray-900 px-3 py-1 rounded hover:bg-gray-100 transition-colors"
            >
              Today
            </button>

            {/* Assigned/Unassigned Toggle */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleViewModeChange('assigned')}
                className={`text-sm ${viewMode === 'assigned' ? 'text-blue-600 font-medium' : 'text-gray-500'}`}
              >
                Assigned
              </button>
              <button
                onClick={() => handleViewModeChange('unassigned')}
                className={`text-sm ${viewMode === 'unassigned' ? 'text-blue-600 font-medium' : 'text-gray-500'}`}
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