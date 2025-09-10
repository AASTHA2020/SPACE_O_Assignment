'use client'

import { useState, useCallback, useMemo } from 'react'
import NavigationBar from './NavigationBar'
import ScheduleGrid from './ScheduleGrid'
import AssignmentPanel from './AssignmentPanel'
import EventsView from './EventsView'
import TeamTrackingView from './TeamTrackingView'
import UnassignedJobsView from './UnassignedJobsView'

import { TeamMember, Appointment, UnassignedJob } from '@/types'

// Sample data - in production this would come from an API
const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  { id: 1, name: 'Member 1', color: 'bg-orange-400' },
  { id: 2, name: 'Member 2', color: 'bg-green-400' },
  { id: 3, name: 'Member 3', color: 'bg-blue-400' },
  { id: 4, name: 'Member 4', color: 'bg-purple-400' },
  { id: 5, name: 'Member 5', color: 'bg-indigo-400' },
  { id: 6, name: 'Member 6', color: 'bg-pink-400' },
  { id: 7, name: 'Member 7', color: 'bg-yellow-400' },
  { id: 8, name: 'Member 8', color: 'bg-red-400' },
  { id: 9, name: 'Member 9', color: 'bg-purple-400' },
  { id: 10, name: 'Member 10', color: 'bg-yellow-400' },
  { id: 11, name: 'Member 11', color: 'bg-green-400' },
]

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 1,
    teamMemberId: 1,
    clientName: 'Client Name',
    startTime: '10:20',
    endTime: '10:45',
    color: 'bg-orange-200', // Member 1 - Orange
    status: 'in-progress',
    priority: 'medium'
  },
  {
    id: 7,
    teamMemberId: 1,
    clientName: 'Early Morning Client',
    startTime: '6:00',
    endTime: '6:30',
    color: 'bg-orange-200', // Member 1 - Orange
    status: 'pending',
    priority: 'high'
  },
  {
    id: 8,
    teamMemberId: 2,
    clientName: 'Morning Client',
    startTime: '6:30',
    endTime: '7:00',
    color: 'bg-green-200', // Member 2 - Green
    status: 'pending',
    priority: 'medium'
  },
  {
    id: 2,
    teamMemberId: 2,
    clientName: 'Client Name',
    startTime: '8:00',
    endTime: '8:30',
    color: 'bg-green-200', // Member 2 - Green
    status: 'completed',
    priority: 'low'
  },
  {
    id: 3,
    teamMemberId: 5,
    clientName: 'Client Name',
    startTime: '9:30',
    endTime: '10:00',
    color: 'bg-indigo-200', // Member 5 - Indigo
    status: 'pending',
    priority: 'high'
  },
  {
    id: 4,
    teamMemberId: 8,
    clientName: 'Client Name',
    startTime: '11:30',
    endTime: '12:00',
    color: 'bg-red-200', // Member 8 - Red
    status: 'in-progress',
    priority: 'medium'
  },
  {
    id: 5,
    teamMemberId: 9,
    clientName: 'Client Name',
    startTime: '13:15',
    endTime: '14:00',
    color: 'bg-purple-200', // Member 9 - Purple
    status: 'completed',
    priority: 'low'
  },
  {
    id: 6,
    teamMemberId: 11,
    clientName: 'Client Name',
    startTime: '12:30',
    endTime: '13:00',
    color: 'bg-green-200', // Member 11 - Green
    status: 'pending',
    priority: 'high'
  },
]

const INITIAL_UNASSIGNED_JOBS: UnassignedJob[] = [
  {
    id: 1,
    clientName: 'Cameron Williamson',
    address: '4140 Parker Rd. Allentown, New Mexico 31134',
    city: 'Allentown, New Mexico',
    jobId: 'JOB106731',
    priority: 'high',
    estimatedDuration: '2 hours'
  },
  {
    id: 2,
    clientName: 'Cameron Williamson',
    address: '4140 Parker Rd. Allentown, New Mexico 31134',
    city: 'Allentown, New Mexico',
    jobId: 'JOB106732',
    priority: 'medium',
    estimatedDuration: '1.5 hours'
  },
  {
    id: 3,
    clientName: 'Cameron Williamson',
    address: '4140 Parker Rd. Allentown, New Mexico 31134',
    city: 'Allentown, New Mexico',
    jobId: 'JOB106733',
    priority: 'low',
    estimatedDuration: '1 hour'
  },
  {
    id: 4,
    clientName: 'Cameron Williamson',
    address: '4140 Parker Rd. Allentown, New Mexico 31134',
    city: 'Allentown, New Mexico',
    jobId: 'JOB106734',
    priority: 'high',
    estimatedDuration: '3 hours'
  }
]

export default function TeamScheduler() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<'assigned' | 'unassigned'>('assigned')
  const [timeSlotDuration, setTimeSlotDuration] = useState('1 hour')
  const [scheduleView, setScheduleView] = useState('Day')
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS)
  const [unassignedJobs, setUnassignedJobs] = useState<UnassignedJob[]>(INITIAL_UNASSIGNED_JOBS)
  const [activeTab, setActiveTab] = useState<'events' | 'team-view' | 'team-tracking'>('team-view')
  const [statusFilter, setStatusFilter] = useState('all')
  const [teamFilter, setTeamFilter] = useState('all')
  const [notification, setNotification] = useState<string | null>(null)

  // Memoized team members to prevent unnecessary re-renders
  const teamMembers = useMemo(() => INITIAL_TEAM_MEMBERS, [])

  // Helper function to get appointment background color based on team member
  const getTeamMemberAppointmentColor = useCallback((teamMemberId: number): string => {
    const teamMember = teamMembers.find(member => member.id === teamMemberId)
    if (!teamMember) return 'bg-gray-200'

    // Convert team member color to lighter appointment background
    const colorMap: { [key: string]: string } = {
      'bg-orange-400': 'bg-orange-200',
      'bg-green-400': 'bg-green-200',
      'bg-blue-400': 'bg-blue-200',
      'bg-purple-400': 'bg-purple-200',
      'bg-indigo-400': 'bg-indigo-200',
      'bg-pink-400': 'bg-pink-200',
      'bg-yellow-400': 'bg-yellow-200',
      'bg-red-400': 'bg-red-200',
    }

    return colorMap[teamMember.color] || 'bg-gray-200'
  }, [teamMembers])

  const handleDateChange = useCallback((direction: 'prev' | 'next') => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate)
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1)
      } else {
        newDate.setMonth(newDate.getMonth() + 1)
      }
      return newDate
    })
  }, [])

  const handleAssignJob = useCallback((jobId: number, teamMemberId: number, timeSlot: string) => {
    console.log('Assigning job:', { jobId, teamMemberId, timeSlot })

    const job = unassignedJobs.find(j => j.id === jobId)
    const teamMember = teamMembers.find(m => m.id === teamMemberId)

    if (!job) {
      console.log('Job not found:', jobId)
      return
    }

    // Remove job from unassigned list
    setUnassignedJobs(prev => prev.filter(j => j.id !== jobId))

    // Parse time slot
    const [startTime] = timeSlot.split('-')
    const endTime = `${parseInt(startTime.split(':')[0]) + 1}:00`

    const newAppointment: Appointment = {
      id: Date.now(),
      teamMemberId,
      clientName: job.clientName,
      startTime,
      endTime,
      color: getTeamMemberAppointmentColor(teamMemberId),
      status: 'pending',
      priority: job.priority
    }

    console.log('Adding new appointment:', newAppointment)
    setAppointments(prev => [...prev, newAppointment])

    // Show notification
    setNotification(`Job assigned to ${teamMember?.name || 'team member'} successfully!`)
    setTimeout(() => setNotification(null), 3000)
  }, [unassignedJobs, teamMembers])

  const handleRemoveAppointment = useCallback((appointmentId: number) => {
    console.log('Removing appointment:', appointmentId)
    
    const appointment = appointments.find(a => a.id === appointmentId)
    if (!appointment) {
      console.log('Appointment not found:', appointmentId)
      return
    }

    // Remove appointment
    setAppointments(prev => prev.filter(a => a.id !== appointmentId))
    
    // Add job back to unassigned list
    const newUnassignedJob: UnassignedJob = {
      id: Date.now(),
      clientName: appointment.clientName,
      address: 'Address will be restored from original data',
      city: 'City will be restored from original data',
      jobId: `JOB${Date.now()}`,
      priority: appointment.priority,
      estimatedDuration: '1 hour'
    }
    
    console.log('Adding job back to unassigned:', newUnassignedJob)
    setUnassignedJobs(prev => [...prev, newUnassignedJob])
  }, [appointments])

  const handleAssignAll = useCallback(() => {
    console.log('Assigning all jobs')
    if (unassignedJobs.length === 0) return

    const jobCount = unassignedJobs.length
    const newAppointments: Appointment[] = []

    unassignedJobs.forEach((job, index) => {
      const teamMemberIndex = index % teamMembers.length
      const teamMember = teamMembers[index % teamMembers.length]
      const timeSlotIndex = Math.floor(index / teamMembers.length)
      const timeSlots = ['6:00-7:00', '7:00-8:00', '8:00-9:00', '9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-13:00', '13:00-14:00']

      if (timeSlotIndex < timeSlots.length) {
        const [startTime] = timeSlots[timeSlotIndex].split('-')
        const endTime = `${parseInt(startTime.split(':')[0]) + 1}:00`

        newAppointments.push({
          id: Date.now() + index,
          teamMemberId: teamMember.id,
          clientName: job.clientName,
          startTime,
          endTime,
          color: getTeamMemberAppointmentColor(teamMember.id),
          status: 'pending',
          priority: job.priority
        })
      }
    })

    console.log('Adding new appointments:', newAppointments)
    setAppointments(prev => [...prev, ...newAppointments])
    setUnassignedJobs([])

    // Show notification
    setNotification(`Successfully assigned all ${jobCount} jobs to team members!`)
    setTimeout(() => setNotification(null), 3000)
  }, [unassignedJobs, teamMembers])

  const handleViewModeChange = useCallback((mode: 'assigned' | 'unassigned') => {
    setViewMode(mode)
  }, [])

  const handleTimeSlotDurationChange = useCallback((duration: string) => {
    setTimeSlotDuration(duration)
  }, [])

  const handleScheduleViewChange = useCallback((view: string) => {
    setScheduleView(view)
  }, [])

  const handleActiveTabChange = useCallback((tab: 'events' | 'team-view' | 'team-tracking') => {
    setActiveTab(tab)
  }, [])

  const handleStatusFilterChange = useCallback((status: string) => {
    setStatusFilter(status)
  }, [])

  const handleTeamFilterChange = useCallback((team: string) => {
    setTeamFilter(team)
  }, [])

  const handleTodayClick = useCallback(() => {
    setCurrentDate(new Date())
  }, [])

  const handleUpdateAppointmentStatus = useCallback((appointmentId: number, newStatus: 'pending' | 'in-progress' | 'completed' | 'cancelled') => {
    setAppointments(prev => prev.map(appointment =>
      appointment.id === appointmentId
        ? {
            ...appointment,
            status: newStatus,
            // Keep the team member's color - status changes don't affect color anymore
            color: getTeamMemberAppointmentColor(appointment.teamMemberId)
          }
        : appointment
    ))

    // Show notification
    const statusText = newStatus === 'in-progress' ? 'In Progress' :
                      newStatus === 'completed' ? 'Completed' :
                      newStatus === 'cancelled' ? 'Cancelled' : 'Pending'
    setNotification(`Appointment status updated to ${statusText}`)
    setTimeout(() => setNotification(null), 3000)
  }, [])



  return (
    <div className="min-h-screen bg-white relative">
      {/* Notification */}
      {notification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-down">
          {notification}
        </div>
      )}

      <NavigationBar
        currentDate={currentDate}
        viewMode={viewMode}
        setViewMode={handleViewModeChange}
        timeSlotDuration={timeSlotDuration}
        setTimeSlotDuration={handleTimeSlotDurationChange}
        scheduleView={scheduleView}
        setScheduleView={handleScheduleViewChange}
        onDateChange={handleDateChange}
        onTodayClick={handleTodayClick}
        activeTab={activeTab}
        setActiveTab={handleActiveTabChange}
        statusFilter={statusFilter}
        setStatusFilter={handleStatusFilterChange}
        teamFilter={teamFilter}
        setTeamFilter={handleTeamFilterChange}
      />

      {/* Conditional Content Based on Active Tab */}
      {activeTab === 'events' && <EventsView />}

      {activeTab === 'team-tracking' && <TeamTrackingView />}

      {activeTab === 'team-view' && (
        <div className="flex">
          <div className="flex-1 min-w-0">
            <ScheduleGrid
              teamMembers={teamMembers}
              appointments={appointments}
              currentDate={currentDate}
              statusFilter={statusFilter}
              teamFilter={teamFilter}
            />
          </div>

          {/* Assignment panel - show based on viewMode */}
          <div className="w-80 flex-shrink-0 bg-gray-50 border-l border-gray-200">
            <AssignmentPanel
              unassignedJobs={unassignedJobs}
              assignedJobs={appointments}
              viewMode={viewMode}
              onAssignJob={handleAssignJob}
              onAssignAll={handleAssignAll}
            />
          </div>
        </div>
      )}


    </div>
  )
} 