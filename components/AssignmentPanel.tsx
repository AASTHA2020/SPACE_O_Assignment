'use client'

import { useState, useCallback, useMemo, memo } from 'react'
import { Plus, MapPin, User, AlertCircle, Clock, Users, CheckCircle } from 'lucide-react'
import { TeamMember, UnassignedJob, Appointment } from '@/types'
import TimeSlotPicker from './TimeSlotPicker'

interface AssignmentPanelProps {
  unassignedJobs: UnassignedJob[]
  onAssignJob: (jobId: number, teamMemberId: number, timeSlot: string) => void
  onAssignAll: () => void
  teamMembers: TeamMember[]
  appointments: Appointment[]
}

// Available time slots for assignment
const TIME_SLOTS = [
  '6:00-7:00', '7:00-8:00', '8:00-9:00', '9:00-10:00',
  '10:00-11:00', '11:00-12:00', '12:00-13:00', '13:00-14:00'
] as const

// Compact job card component
const JobCard = ({ 
  job, 
  onAssign, 
  onQuickAssign, 
  teamMembers, 
  selectedMember, 
  selectedTimeSlot,
  onMemberChange,
  onTimeSlotChange
}: {
  job: UnassignedJob
  onAssign: () => void
  onQuickAssign: () => void
  teamMembers: TeamMember[]
  selectedMember: number | null
  selectedTimeSlot: string
  onMemberChange: (memberId: number) => void
  onTimeSlotChange: (timeSlot: string) => void
}) => (
  <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-all duration-200">
    {/* Job Header - Compact */}
    <div className="flex items-start justify-between mb-2">
      <div className="flex items-center space-x-2">
        <User className="w-4 h-4 text-blue-600 flex-shrink-0" />
        <span className="font-semibold text-gray-900 text-sm truncate" title={job.clientName}>
          {job.clientName}
        </span>
      </div>
      <span className="text-xs text-blue-700 bg-blue-100 px-2 py-1 rounded-full font-medium flex-shrink-0">
        {job.jobId}
      </span>
    </div>

    {/* Address - Compact */}
    <div className="flex items-start space-x-2 mb-3">
      <MapPin className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
      <span className="text-xs text-gray-700 line-clamp-2" title={job.address}>
        {job.address}
      </span>
    </div>

    {/* Assignment Controls - Compact */}
    <div className="space-y-2">
      {/* Team Member Selection */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center">
          <Users className="w-3 h-3 mr-1 text-blue-600" />
          Assign to:
        </label>
        <select
          value={selectedMember || ''}
          onChange={(e) => onMemberChange(Number(e.target.value))}
          className="w-full px-2 py-1.5 border border-gray-300 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 hover:border-gray-400 transition-colors"
          aria-label="Select team member"
        >
          <option value="" className="text-gray-500 bg-white">Select member</option>
          {teamMembers.map((member) => (
            <option key={member.id} value={member.id} className="text-gray-900 bg-white">
              {member.name}
            </option>
          ))}
        </select>
      </div>

      {/* Time Slot Selection */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center">
          <Clock className="w-3 h-3 mr-1 text-green-600" />
          Time:
        </label>
        <select
          value={selectedTimeSlot}
          onChange={(e) => onTimeSlotChange(e.target.value)}
          className="w-full px-2 py-1.5 border border-gray-300 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-gray-900 hover:border-gray-400 transition-colors"
          aria-label="Select time slot"
        >
          <option value="" className="text-gray-500 bg-white">Select time</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot} className="text-gray-900 bg-white">
              {slot}
            </option>
          ))}
        </select>
      </div>

      {/* Action Buttons - Compact */}
      <div className="flex space-x-2">
        <button
          onClick={onQuickAssign}
          className="flex-1 bg-gray-100 text-gray-700 px-2 py-1.5 rounded-md text-xs hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 font-medium"
        >
          Quick
        </button>
        <button
          onClick={onAssign}
          disabled={!selectedMember || !selectedTimeSlot}
          className="flex-1 bg-blue-600 text-white px-2 py-1.5 rounded-md text-xs hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
        >
          Assign
        </button>
      </div>
    </div>
  </div>
)

const AssignmentPanel = memo(function AssignmentPanel({
  unassignedJobs,
  onAssignJob,
  onAssignAll,
  teamMembers,
  appointments
}: AssignmentPanelProps) {
  const [selectedJob, setSelectedJob] = useState<UnassignedJob | null>(null)
  const [selectedMember, setSelectedMember] = useState<number | null>(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('')
  const [showTimeSlotPicker, setShowTimeSlotPicker] = useState(false)
  const [currentJobForAssignment, setCurrentJobForAssignment] = useState<UnassignedJob | null>(null)

  // Memoize time slots to prevent unnecessary re-renders
  const timeSlots = useMemo(() => TIME_SLOTS, [])

  const handleAssign = useCallback(() => {
    if (selectedJob && selectedMember && selectedTimeSlot) {
      console.log('AssignmentPanel: Assigning job', { selectedJob, selectedMember, selectedTimeSlot })
      onAssignJob(selectedJob.id, selectedMember, selectedTimeSlot)
      setSelectedJob(null)
      setSelectedMember(null)
      setSelectedTimeSlot('')
    }
  }, [selectedJob, selectedMember, selectedTimeSlot, onAssignJob])

  const handleQuickAssign = useCallback((job: UnassignedJob) => {
    console.log('AssignmentPanel: Quick assigning job', job)
    setCurrentJobForAssignment(job)
    setShowTimeSlotPicker(true)
  }, [])

  const handleTimeSlotPickerConfirm = useCallback((teamMemberId: number, timeSlot: string) => {
    if (currentJobForAssignment) {
      onAssignJob(currentJobForAssignment.id, teamMemberId, timeSlot)
      setCurrentJobForAssignment(null)
    }
  }, [currentJobForAssignment, onAssignJob])

  const handleTimeSlotPickerClose = useCallback(() => {
    setShowTimeSlotPicker(false)
    setCurrentJobForAssignment(null)
  }, [])

  const handleMemberChange = useCallback((memberId: number) => {
    setSelectedMember(memberId)
  }, [])

  const handleTimeSlotChange = useCallback((timeSlot: string) => {
    setSelectedTimeSlot(timeSlot)
  }, [])

  const handleAssignAll = useCallback(() => {
    console.log('AssignmentPanel: Assigning all jobs')
    onAssignAll()
  }, [onAssignAll])

  // Reset selection when unassigned jobs change
  useMemo(() => {
    if (!unassignedJobs.find(job => job.id === selectedJob?.id)) {
      setSelectedJob(null)
      setSelectedMember(null)
      setSelectedTimeSlot('')
    }
  }, [unassignedJobs, selectedJob])

  return (
    <>
      <div className="h-full flex flex-col bg-white border-l border-gray-200">
        {/* Header with Assign All button */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-900">Assign All</h3>
            <button
              onClick={onAssignAll}
              disabled={unassignedJobs.length === 0}
              className="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              +
            </button>
          </div>
        </div>

      {/* Unassigned Jobs List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {unassignedJobs.length > 0 ? (
          unassignedJobs.map((job, index) => (
            <div key={job.id} className="border border-gray-200 rounded p-3">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-gray-900 text-sm">{job.clientName}</h4>
                <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  {job.jobId}
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-3">{job.address}</p>

              {/* Assignment Button */}
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setCurrentJobForAssignment(job)
                    setShowTimeSlotPicker(true)
                  }}
                  className="w-full bg-blue-600 text-white text-sm py-2 rounded hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Clock className="w-4 h-4" />
                  <span>Assign with Time</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-700 mb-1">All jobs assigned!</p>
            <p className="text-xs text-gray-600">Great work! All jobs have been assigned to team members.</p>
          </div>
        )}
      </div>
      </div>

      {/* Time Slot Picker Modal */}
      <TimeSlotPicker
        isOpen={showTimeSlotPicker}
        onClose={handleTimeSlotPickerClose}
        onConfirm={handleTimeSlotPickerConfirm}
        teamMembers={teamMembers}
        appointments={appointments}
        jobTitle={currentJobForAssignment?.clientName || ''}
      />
    </>
  )
})

export default AssignmentPanel 