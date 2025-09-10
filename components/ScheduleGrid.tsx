'use client'

import { memo, useMemo } from 'react'
import { TeamMember, Appointment, TimeSlot } from '@/types'
import { X } from 'lucide-react'

interface ScheduleGridProps {
  teamMembers: TeamMember[]
  appointments: Appointment[]
  currentDate: Date
  statusFilter?: string
  teamFilter?: string
}

// Time slots configuration with 30-minute intervals
const TIME_SLOTS: TimeSlot[] = [
  { time: '6:00', displayTime: '6am' },
  { time: '6:30', displayTime: '' },
  { time: '7:00', displayTime: '7am' },
  { time: '7:30', displayTime: '' },
  { time: '8:00', displayTime: '8am' },
  { time: '8:30', displayTime: '' },
  { time: '9:00', displayTime: '9am' },
  { time: '9:30', displayTime: '' },
  { time: '10:00', displayTime: '10am' },
  { time: '10:30', displayTime: '' },
  { time: '11:00', displayTime: '11am' },
  { time: '11:30', displayTime: '' },
  { time: '12:00', displayTime: '12pm' },
  { time: '12:30', displayTime: '' },
  { time: '13:00', displayTime: '1pm' },
  { time: '13:30', displayTime: '' },
  { time: '14:00', displayTime: '2pm' },
  { time: '14:30', displayTime: '' }
]

// Utility function for time formatting
const formatTime = (time: string): string => {
  if (!time || !time.includes(':')) return time

  const [hour, minute] = time.split(':')
  const hourNum = parseInt(hour, 10)
  const minuteStr = minute || '00'

  const ampm = hourNum >= 12 ? 'pm' : 'am'
  let displayHour = hourNum

  if (hourNum === 0) {
    displayHour = 12 // 12 AM
  } else if (hourNum > 12) {
    displayHour = hourNum - 12 // Convert to 12-hour format
  }

  return `${displayHour}:${minuteStr} ${ampm}`
}

// Simple appointment component matching target design
const AppointmentBlock = memo(({
  appointment,
  spanWidth
}: {
  appointment: Appointment
  spanWidth: number
}) => {
  // Get border color based on background color
  const getBorderColor = (bgColor: string): string => {
    const borderMap: { [key: string]: string } = {
      'bg-orange-200': 'border-orange-300',
      'bg-green-200': 'border-green-300',
      'bg-blue-200': 'border-blue-300',
      'bg-purple-200': 'border-purple-300',
      'bg-indigo-200': 'border-indigo-300',
      'bg-pink-200': 'border-pink-300',
      'bg-yellow-200': 'border-yellow-300',
      'bg-red-200': 'border-red-300',
      'bg-gray-200': 'border-gray-300',
    }
    return borderMap[bgColor] || 'border-gray-300'
  }

  // Adjust text size and layout based on appointment width
  const isNarrow = spanWidth === 1 // Single 30-minute slot

  return (
    <div
      className={`${appointment.color} border ${getBorderColor(appointment.color)} rounded p-1 absolute top-0 left-0 h-full overflow-hidden`}
      style={{ width: `${spanWidth * 100}%` }}
    >
      <div className={`font-medium text-gray-900 ${isNarrow ? 'text-xs mb-0' : 'text-xs mb-1'} truncate`}>
        {appointment.clientName}
      </div>
      <div className={`text-gray-600 ${isNarrow ? 'text-xs leading-tight' : 'text-xs'}`}>
        {isNarrow ? (
          // For narrow slots, show compact time format
          <div className="space-y-0">
            <div className="truncate">{formatTime(appointment.startTime)}</div>
            <div className="truncate">- {formatTime(appointment.endTime)}</div>
          </div>
        ) : (
          // For wider slots, show full time range on one line
          <div className="truncate">
            {formatTime(appointment.startTime)} - {formatTime(appointment.endTime)}
          </div>
        )}
      </div>
    </div>
  )
})

AppointmentBlock.displayName = 'AppointmentBlock'

// Simple team member row matching target design
const TeamMemberRow = memo(({
  member,
  timeSlots,
  appointments
}: {
  member: TeamMember
  timeSlots: TimeSlot[]
  appointments: Appointment[]
}) => {
  const timeToMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number)
    return hours * 60 + minutes
  }

  const getAppointmentSpan = (appointment: Appointment, currentSlotTime: string) => {
    const appointmentStartMinutes = timeToMinutes(appointment.startTime)
    const appointmentEndMinutes = timeToMinutes(appointment.endTime)
    const currentSlotMinutes = timeToMinutes(currentSlotTime)

    // Only render appointment in its starting slot
    if (appointmentStartMinutes !== currentSlotMinutes) {
      return null
    }

    // Calculate how many 30-minute slots this appointment spans
    const durationMinutes = appointmentEndMinutes - appointmentStartMinutes
    const spanSlots = Math.ceil(durationMinutes / 30)

    return spanSlots
  }

  const getAppointmentsForSlot = (timeSlot: string) => {
    return appointments.filter(appointment => {
      if (appointment.teamMemberId !== member.id) return false

      const slotMinutes = timeToMinutes(timeSlot)
      const appointmentStartMinutes = timeToMinutes(appointment.startTime)
      const appointmentEndMinutes = timeToMinutes(appointment.endTime)

      // Check if this slot is within the appointment duration
      return appointmentStartMinutes <= slotMinutes && appointmentEndMinutes > slotMinutes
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
      {timeSlots.map((slot, index) => {
        const slotAppointments = getAppointmentsForSlot(slot.time)

        // Show border only for 30-minute slots (slots without displayTime) that have a next slot
        const showBorder = !slot.displayTime && index < timeSlots.length - 1

        return (
          <div
            key={`${member.id}-${slot.time}`}
            className={`w-32 p-2 relative ${
              showBorder ? 'border-r border-gray-200' : ''
            }`}
          >
            {slotAppointments.map((appointment) => {
              const spanSlots = getAppointmentSpan(appointment, slot.time)
              if (spanSlots === null) return null

              return (
                <AppointmentBlock
                  key={appointment.id}
                  appointment={appointment}
                  spanWidth={spanSlots}
                />
              )
            })}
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
    <div className="bg-white">
      {/* Header row with time slots */}
      <div className="border-b border-gray-200">
        <div className="flex">
          <div className="w-40 flex-shrink-0 border-r border-gray-200 bg-gray-50 py-2">
            <h2 className="text-sm font-medium text-black w-full text-center">Team</h2>
          </div>
          {timeSlots.map((slot, index) => {
            // Show border only for 30-minute slots (slots without displayTime) that have a next slot
            const showBorder = !slot.displayTime && index < timeSlots.length - 1

            return (
              <div
                key={slot.time}
                className={`w-32 py-2 bg-gray-50 ${
                  showBorder ? 'border-r border-gray-200' : ''
                }`}
              >
                <span className="text-sm font-medium text-black w-full block text-center">{slot.displayTime}</span>
              </div>
            )
          })}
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
          />
        ))}
      </div>
    </div>
  )
})

export default ScheduleGrid 