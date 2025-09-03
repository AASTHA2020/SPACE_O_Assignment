'use client'

import { memo, useMemo } from 'react'
import { TeamMember, Appointment, TimeSlot } from '@/types'
import { X } from 'lucide-react'

interface ScheduleGridProps {
  teamMembers: TeamMember[]
  appointments: Appointment[]
  currentDate: Date
  onRemoveAppointment?: (appointmentId: number) => void
  onUpdateAppointmentStatus?: (appointmentId: number, status: 'pending' | 'in-progress' | 'completed' | 'cancelled') => void
  statusFilter?: string
  teamFilter?: string
}

// Time slots configuration - easily configurable
const TIME_SLOTS: TimeSlot[] = [
  { time: '6:00', displayTime: '6am' },
  { time: '7:00', displayTime: '7am' },
  { time: '8:00', displayTime: '8am' },
  { time: '9:00', displayTime: '9am' },
  { time: '10:00', displayTime: '10am' },
  { time: '11:00', displayTime: '11am' },
  { time: '12:00', displayTime: '12pm' },
  { time: '13:00', displayTime: '1pm' },
  { time: '14:00', displayTime: '2pm' }
]

// Utility function for time formatting
const formatTime = (time: string): string => {
  const [hour, minute] = time.split(':')
  const hourNum = parseInt(hour)
  const ampm = hourNum >= 12 ? 'pm' : 'am'
  const displayHour = hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum
  return `${displayHour}:${minute} ${ampm}`
}

// Memoized appointment component for better performance
const AppointmentBlock = memo(({
  appointment,
  onRemove,
  onUpdateStatus
}: {
  appointment: Appointment
  onRemove?: (appointmentId: number) => void
  onUpdateStatus?: (appointmentId: number, status: 'pending' | 'in-progress' | 'completed' | 'cancelled') => void
}) => {
  const getStatusIcon = () => {
    switch (appointment.status) {
      case 'completed': return '✓'
      case 'in-progress': return '⏳'
      case 'cancelled': return '✕'
      default: return '⏸'
    }
  }

  const getStatusColor = () => {
    switch (appointment.status) {
      case 'completed': return 'text-green-600'
      case 'in-progress': return 'text-blue-600'
      case 'cancelled': return 'text-red-600'
      default: return 'text-yellow-600'
    }
  }

  return (
    <div
      className={`${appointment.color} rounded p-1 text-xs border border-gray-300 relative group cursor-pointer hover:shadow-md transition-all`}
      title={`${appointment.clientName} - ${appointment.status}`}
    >
      {onRemove && (
        <button
          onClick={() => {
            console.log('ScheduleGrid: Removing appointment', appointment.id)
            onRemove(appointment.id)
          }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 z-10"
          aria-label="Remove appointment"
        >
          <X className="w-2 h-2" />
        </button>
      )}

      {/* Status indicator */}
      <div className={`absolute top-0 left-0 w-3 h-3 flex items-center justify-center ${getStatusColor()}`}>
        <span className="text-xs">{getStatusIcon()}</span>
      </div>

      <div className="font-medium text-gray-900 text-xs truncate mt-2" title={appointment.clientName}>
        {appointment.clientName}
      </div>
      <div className="text-gray-700 text-xs">
        {formatTime(appointment.startTime)} - {formatTime(appointment.endTime)}
      </div>

      {/* Status update dropdown - shows on hover */}
      {onUpdateStatus && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-20 mt-1">
          <select
            onChange={(e) => {
              if (e.target.value) {
                onUpdateStatus(appointment.id, e.target.value as any)
              }
            }}
            className="w-full text-xs p-1 bg-white text-gray-900 border-none focus:outline-none"
            defaultValue=""
          >
            <option value="" className="text-gray-500 bg-white">Change Status</option>
            <option value="pending" className="text-gray-900 bg-white">⏸ Pending</option>
            <option value="in-progress" className="text-gray-900 bg-white">⏳ In Progress</option>
            <option value="completed" className="text-gray-900 bg-white">✓ Completed</option>
            <option value="cancelled" className="text-gray-900 bg-white">✕ Cancelled</option>
          </select>
        </div>
      )}
    </div>
  )
})

AppointmentBlock.displayName = 'AppointmentBlock'

// Memoized team member row component
const TeamMemberRow = memo(({
  member,
  timeSlots,
  appointments,
  onRemoveAppointment,
  onUpdateAppointmentStatus
}: {
  member: TeamMember
  timeSlots: TimeSlot[]
  appointments: Appointment[]
  onRemoveAppointment?: (appointmentId: number) => void
  onUpdateAppointmentStatus?: (appointmentId: number, status: 'pending' | 'in-progress' | 'completed' | 'cancelled') => void
}) => {
  const getAppointmentsForSlot = (timeSlot: string) => {
    return appointments.filter(appointment => {
      if (appointment.teamMemberId !== member.id) return false
      
      const slotHour = parseInt(timeSlot.split(':')[0])
      const appointmentStartHour = parseInt(appointment.startTime.split(':')[0])
      const appointmentEndHour = parseInt(appointment.endTime.split(':')[0])
      
      return appointmentStartHour <= slotHour && appointmentEndHour > slotHour
    })
  }

  return (
    <div className="flex min-h-[50px] border-b border-gray-200">
      {/* Team member name with colored indicator */}
      <div className="w-40 flex-shrink-0 border-r border-gray-200 bg-white px-3 py-3 flex items-center">
        <div
          className={`w-2 h-2 rounded-full ${member.color} mr-2 flex-shrink-0`}
          aria-label={`${member.name} indicator`}
        />
        <span className="text-sm text-gray-900 truncate" title={member.name}>
          {member.name}
        </span>
      </div>

      {/* Time slots for this member */}
      {timeSlots.map((slot) => {
        const slotAppointments = getAppointmentsForSlot(slot.time)

        return (
          <div
            key={`${member.id}-${slot.time}`}
            className={`flex-1 min-w-[80px] border-r border-gray-200 relative p-2 ${
              slotAppointments.length === 0 ? 'hover:bg-green-50 cursor-pointer' : ''
            }`}
            title={slotAppointments.length === 0 ? 'Available time slot' : 'Occupied time slot'}
          >
            {slotAppointments.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              </div>
            )}
            {slotAppointments.map((appointment) => (
              <AppointmentBlock
                key={appointment.id}
                appointment={appointment}
                onRemove={onRemoveAppointment}
                onUpdateStatus={onUpdateAppointmentStatus}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
})

TeamMemberRow.displayName = 'TeamMemberRow'

const ScheduleGrid = memo(function ScheduleGrid({
  teamMembers,
  appointments,
  currentDate,
  onRemoveAppointment,
  onUpdateAppointmentStatus,
  statusFilter = 'all',
  teamFilter = 'all'
}: ScheduleGridProps) {
  // Memoize time slots to prevent unnecessary re-renders
  const timeSlots = useMemo(() => TIME_SLOTS, [])

  // Filter team members based on team filter
  const filteredTeamMembers = useMemo(() => {
    if (teamFilter === 'all') return teamMembers

    // Extract member number from filter (e.g., 'member-1' -> 1)
    const memberNumber = teamFilter.split('-')[1]
    return teamMembers.filter(member =>
      member.name.toLowerCase().includes(`member ${memberNumber}`)
    )
  }, [teamMembers, teamFilter])

  // Filter appointments based on status filter
  const filteredAppointments = useMemo(() => {
    if (statusFilter === 'all') return appointments

    if (statusFilter === 'assigned') return appointments
    if (statusFilter === 'unassigned') return []
    if (statusFilter === 'completed') return appointments.filter(apt => apt.status === 'completed')
    if (statusFilter === 'in-progress') return appointments.filter(apt => apt.status === 'in-progress')

    return appointments
  }, [appointments, statusFilter])

  return (
    <div className="bg-white border border-gray-200">
      {/* Legend */}
      <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-4 text-xs text-gray-600">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-yellow-200 rounded"></div>
            <span>⏸ Pending</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-200 rounded"></div>
            <span>⏳ In Progress</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-200 rounded"></div>
            <span>✓ Completed</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-200 rounded"></div>
            <span>✕ Cancelled</span>
          </div>
        </div>
      </div>

      {/* Header row with time slots */}
      <div className="border-b border-gray-200">
        <div className="flex">
          <div className="w-40 flex-shrink-0 border-r border-gray-200 bg-gray-50 px-3 py-2">
            <h2 className="text-sm font-medium text-gray-700">Team</h2>
          </div>
          {timeSlots.map((slot) => (
            <div
              key={slot.time}
              className="flex-1 min-w-[80px] border-r border-gray-200 px-2 py-2 text-center bg-gray-50"
            >
              <span className="text-sm text-gray-700">{slot.displayTime}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Team member rows */}
      <div>
        {filteredTeamMembers.map((member) => (
          <TeamMemberRow
            key={member.id}
            member={member}
            timeSlots={timeSlots}
            appointments={filteredAppointments}
            onRemoveAppointment={onRemoveAppointment}
            onUpdateAppointmentStatus={onUpdateAppointmentStatus}
          />
        ))}
      </div>
    </div>
  )
})

export default ScheduleGrid 