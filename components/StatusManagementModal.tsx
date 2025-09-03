'use client'

import { memo, useState, useCallback } from 'react'
import { X, CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react'
import { Appointment } from '@/types'

interface StatusManagementModalProps {
  isOpen: boolean
  onClose: () => void
  appointments: Appointment[]
  onBulkStatusUpdate: (appointmentIds: number[], status: 'pending' | 'in-progress' | 'completed' | 'cancelled') => void
}

const StatusManagementModal = memo(function StatusManagementModal({
  isOpen,
  onClose,
  appointments,
  onBulkStatusUpdate
}: StatusManagementModalProps) {
  const [selectedAppointments, setSelectedAppointments] = useState<number[]>([])
  const [selectedStatus, setSelectedStatus] = useState<'pending' | 'in-progress' | 'completed' | 'cancelled'>('pending')

  const handleSelectAll = useCallback(() => {
    if (selectedAppointments.length === appointments.length) {
      setSelectedAppointments([])
    } else {
      setSelectedAppointments(appointments.map(apt => apt.id))
    }
  }, [selectedAppointments, appointments])

  const handleSelectAppointment = useCallback((appointmentId: number) => {
    setSelectedAppointments(prev => 
      prev.includes(appointmentId) 
        ? prev.filter(id => id !== appointmentId)
        : [...prev, appointmentId]
    )
  }, [])

  const handleBulkUpdate = useCallback(() => {
    if (selectedAppointments.length > 0) {
      onBulkStatusUpdate(selectedAppointments, selectedStatus)
      setSelectedAppointments([])
      onClose()
    }
  }, [selectedAppointments, selectedStatus, onBulkStatusUpdate, onClose])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'in-progress': return <Clock className="w-4 h-4 text-blue-600" />
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-600" />
      default: return <AlertCircle className="w-4 h-4 text-yellow-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-200'
      case 'in-progress': return 'bg-blue-200'
      case 'cancelled': return 'bg-red-200'
      default: return 'bg-yellow-200'
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Manage Appointment Status</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Bulk Actions */}
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedAppointments.length === appointments.length && appointments.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Select All ({selectedAppointments.length} selected)
                </span>
              </label>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as any)}
                className="text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900"
              >
                <option value="pending" className="text-gray-900 bg-white">⏸ Pending</option>
                <option value="in-progress" className="text-gray-900 bg-white">⏳ In Progress</option>
                <option value="completed" className="text-gray-900 bg-white">✓ Completed</option>
                <option value="cancelled" className="text-gray-900 bg-white">✕ Cancelled</option>
              </select>
              
              <button
                onClick={handleBulkUpdate}
                disabled={selectedAppointments.length === 0}
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Update Selected ({selectedAppointments.length})
              </button>
            </div>
          </div>

          {/* Appointments List */}
          <div className="max-h-96 overflow-y-auto space-y-2">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedAppointments.includes(appointment.id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={selectedAppointments.includes(appointment.id)}
                      onChange={() => handleSelectAppointment(appointment.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900">{appointment.clientName}</h4>
                      <p className="text-sm text-gray-600">
                        {appointment.startTime} - {appointment.endTime}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className={`px-3 py-1 rounded-full ${getStatusColor(appointment.status)} flex items-center space-x-1`}>
                      {getStatusIcon(appointment.status)}
                      <span className="text-sm font-medium capitalize">{appointment.status.replace('-', ' ')}</span>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      appointment.priority === 'high' ? 'bg-red-100 text-red-800' :
                      appointment.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {appointment.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleBulkUpdate}
            disabled={selectedAppointments.length === 0}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Update Status ({selectedAppointments.length})
          </button>
        </div>
      </div>
    </div>
  )
})

export default StatusManagementModal
