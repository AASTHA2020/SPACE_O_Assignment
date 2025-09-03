'use client'

import { memo, useState, useCallback } from 'react'
import { Clock, CheckCircle, X } from 'lucide-react'
import { TeamMember, Appointment } from '@/types'

interface TimeSlotPickerProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (teamMemberId: number, timeSlot: string) => void
  teamMembers: TeamMember[]
  appointments: Appointment[]
  jobTitle: string
}

const TIME_SLOTS = [
  '6:00-7:00', '7:00-8:00', '8:00-9:00', '9:00-10:00', '10:00-11:00', '11:00-12:00',
  '12:00-13:00', '13:00-14:00', '14:00-15:00', '15:00-16:00', '16:00-17:00', '17:00-18:00'
]

const TimeSlotPicker = memo(function TimeSlotPicker({
  isOpen,
  onClose,
  onConfirm,
  teamMembers,
  appointments,
  jobTitle
}: TimeSlotPickerProps) {
  const [selectedMember, setSelectedMember] = useState<number | null>(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('')

  const handleConfirm = useCallback(() => {
    if (selectedMember && selectedTimeSlot) {
      onConfirm(selectedMember, selectedTimeSlot)
      setSelectedMember(null)
      setSelectedTimeSlot('')
      onClose()
    }
  }, [selectedMember, selectedTimeSlot, onConfirm, onClose])

  const handleClose = useCallback(() => {
    setSelectedMember(null)
    setSelectedTimeSlot('')
    onClose()
  }, [onClose])

  // Check if a time slot is occupied for a specific team member
  const isTimeSlotOccupied = useCallback((memberId: number, timeSlot: string) => {
    const [startTime] = timeSlot.split('-')
    return appointments.some(appointment => {
      if (appointment.teamMemberId !== memberId) return false
      
      const appointmentStartHour = parseInt(appointment.startTime.split(':')[0])
      const slotStartHour = parseInt(startTime.split(':')[0])
      
      return appointmentStartHour === slotStartHour
    })
  }, [appointments])

  // Get available time slots for selected member
  const getAvailableTimeSlots = useCallback(() => {
    if (!selectedMember) return TIME_SLOTS
    
    return TIME_SLOTS.map(slot => ({
      slot,
      available: !isTimeSlotOccupied(selectedMember, slot)
    }))
  }, [selectedMember, isTimeSlotOccupied])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Assign Job</h3>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Job: {jobTitle}</h4>
          </div>

          {/* Team Member Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Team Member:
            </label>
            <select
              value={selectedMember || ''}
              onChange={(e) => setSelectedMember(Number(e.target.value) || null)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" className="text-gray-900 bg-white">Choose a team member...</option>
              {teamMembers.map((member) => (
                <option key={member.id} value={member.id} className="text-gray-900 bg-white">
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          {/* Time Slot Selection */}
          {selectedMember && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Time Slot:
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {getAvailableTimeSlots().map(({ slot, available }) => (
                  <button
                    key={slot}
                    onClick={() => available && setSelectedTimeSlot(slot)}
                    disabled={!available}
                    className={`p-2 text-sm rounded-md border transition-colors ${
                      selectedTimeSlot === slot
                        ? 'bg-blue-100 border-blue-500 text-blue-700'
                        : available
                        ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{slot}</span>
                      {available ? (
                        <CheckCircle className="w-3 h-3 text-green-500" />
                      ) : (
                        <Clock className="w-3 h-3 text-red-500" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                <span className="inline-flex items-center space-x-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>Available</span>
                </span>
                <span className="inline-flex items-center space-x-1 ml-4">
                  <Clock className="w-3 h-3 text-red-500" />
                  <span>Occupied</span>
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-4 border-t border-gray-200">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedMember || !selectedTimeSlot}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Assign Job
          </button>
        </div>
      </div>
    </div>
  )
})

export default TimeSlotPicker
