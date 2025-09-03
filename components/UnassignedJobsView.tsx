'use client'

import { memo, useState, useCallback } from 'react'
import { MapPin, User, Clock, AlertCircle } from 'lucide-react'
import { UnassignedJob, TeamMember, Appointment } from '@/types'
import TimeSlotPicker from './TimeSlotPicker'

interface UnassignedJobsViewProps {
  unassignedJobs: UnassignedJob[]
  teamMembers: TeamMember[]
  onAssignJob: (jobId: number, teamMemberId: number, timeSlot: string) => void
  appointments: Appointment[]
}

const UnassignedJobCard = memo(({
  job,
  teamMembers,
  onAssignJob,
  onOpenTimeSlotPicker
}: {
  job: UnassignedJob
  teamMembers: TeamMember[]
  onAssignJob: (jobId: number, teamMemberId: number, timeSlot: string) => void
  onOpenTimeSlotPicker: (job: UnassignedJob) => void
}) => (
  <div className="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center space-x-2">
        <AlertCircle className="w-5 h-5 text-orange-500" />
        <h3 className="font-semibold text-gray-900">{job.clientName}</h3>
      </div>
      <div className="flex items-center space-x-2">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          job.priority === 'high' ? 'bg-red-100 text-red-800' :
          job.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {job.priority.toUpperCase()}
        </span>
        <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2 py-1 rounded-full">
          {job.jobId}
        </span>
      </div>
    </div>
    
    <div className="mb-4 space-y-2">
      <div className="flex items-start space-x-2">
        <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
        <span className="text-sm text-gray-600">{job.address}</span>
      </div>
      <div className="flex items-center space-x-2">
        <Clock className="w-4 h-4 text-blue-500" />
        <span className="text-sm text-gray-600">Est. Duration: {job.estimatedDuration}</span>
      </div>
    </div>
    
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Assign to Team Member:
        </label>
        <select
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => {
            if (e.target.value) {
              const memberId = parseInt(e.target.value)
              const timeSlot = '9:00-10:00' // Default time slot
              onAssignJob(job.id, memberId, timeSlot)
            }
          }}
          defaultValue=""
        >
          <option value="" className="text-gray-900 bg-white">Select team member...</option>
          {teamMembers.map((member) => (
            <option key={member.id} value={member.id} className="text-gray-900 bg-white">
              {member.name}
            </option>
          ))}
        </select>
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={() => onOpenTimeSlotPicker(job)}
          className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center space-x-1"
        >
          <Clock className="w-4 h-4" />
          <span>Assign</span>
        </button>
        <button className="flex-1 bg-gray-100 text-gray-700 text-sm py-2 px-3 rounded-md hover:bg-gray-200 transition-colors">
          Later
        </button>
      </div>
    </div>
  </div>
))

UnassignedJobCard.displayName = 'UnassignedJobCard'

const UnassignedJobsView = memo(function UnassignedJobsView({
  unassignedJobs,
  teamMembers,
  onAssignJob,
  appointments
}: UnassignedJobsViewProps) {
  const [showTimeSlotPicker, setShowTimeSlotPicker] = useState(false)
  const [currentJobForAssignment, setCurrentJobForAssignment] = useState<UnassignedJob | null>(null)

  const handleOpenTimeSlotPicker = useCallback((job: UnassignedJob) => {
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
  return (
    <>
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="w-6 h-6 text-orange-500" />
            <h2 className="text-2xl font-bold text-gray-900">Unassigned Jobs</h2>
          </div>
          <p className="text-gray-600">
            {unassignedJobs.length} job{unassignedJobs.length !== 1 ? 's' : ''} waiting to be assigned to team members
          </p>
        </div>
      
      {unassignedJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {unassignedJobs.map((job) => (
            <UnassignedJobCard
              key={job.id}
              job={job}
              teamMembers={teamMembers}
              onAssignJob={onAssignJob}
              onOpenTimeSlotPicker={handleOpenTimeSlotPicker}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">All Jobs Assigned!</h3>
          <p className="text-gray-600">Great work! All jobs have been assigned to team members.</p>
        </div>
      )}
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

export default UnassignedJobsView
