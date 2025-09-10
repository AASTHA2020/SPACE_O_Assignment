'use client'

import { memo } from 'react'
import { Plus } from 'lucide-react'
import { UnassignedJob, Appointment } from '@/types'

interface AssignmentPanelProps {
  unassignedJobs: UnassignedJob[]
  assignedJobs: Appointment[]
  viewMode: 'assigned' | 'unassigned'
  onAssignJob: (jobId: number, teamMemberId: number, timeSlot: string) => void
  onAssignAll: () => void
}

const AssignmentPanel = memo(function AssignmentPanel({
  unassignedJobs,
  assignedJobs,
  viewMode,
  onAssignAll
}: AssignmentPanelProps) {
  return (
    <div className="w-full bg-white p-4 pb-5">
      {/* Header */}
      <div className="mb-4">
        {viewMode === 'assigned' ? (
          <h2 className="text-lg font-semibold text-gray-900">Assigned Jobs</h2>
        ) : (
          <button
            onClick={onAssignAll}
            className="flex items-center text-lg font-semibold text-gray-900 border border-gray-300 rounded px-4 py-2 hover:bg-gray-50 transition-colors w-full justify-center"
          >
            <span className="mr-2">Assign All</span>
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {viewMode === 'unassigned' ? (
          // Show unassigned jobs
          unassignedJobs.map((job, index) => (
            <div key={job.id} className={`bg-white p-2 ${index < unassignedJobs.length - 1 ? 'border-b border-gray-200' : ''}`}>
              {/* First row: Name and Job ID */}
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{job.clientName}</h3>
                <span className="text-sm text-gray-600">{job.jobId}</span>
              </div>

              {/* Second row: Address and Assign button */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600">{job.address}</p>
                  <p className="text-sm text-gray-600">{job.city}</p>
                </div>
                <button className="ml-3 px-3 py-1 text-gray-700 text-sm rounded bg-gray-50 hover:bg-gray-100 transition-colors">
                  Assign
                </button>
              </div>
            </div>
          ))
        ) : (
          // Show assigned jobs
          assignedJobs.map((job) => (
            <div key={job.id} className="bg-white p-4">
              {/* First row: Name and Job ID */}
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{job.clientName}</h3>
                <span className="text-sm text-gray-600">JOB{job.id.toString().padStart(6, '0')}</span>
              </div>

              {/* Second row: Time and Status */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600">{job.startTime} - {job.endTime}</p>
                  <p className="text-sm text-gray-500 capitalize">{job.status}</p>
                </div>
                <span className="ml-3 px-3 py-1 text-gray-700 text-sm rounded bg-gray-50">
                  Assigned
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
})

export default AssignmentPanel
