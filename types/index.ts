import { ReactNode } from 'react'

export interface TeamMember {
  id: number
  name: string
  color: string
}

export interface Appointment {
  id: number
  teamMemberId: number
  clientName: string
  startTime: string
  endTime: string
  color: string
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high'
}

export interface UnassignedJob {
  city: ReactNode
  id: number
  clientName: string
  address: string
  jobId: string
  priority: 'low' | 'medium' | 'high'
  estimatedDuration: string
}

export interface TimeSlot {
  time: string
  displayTime: string
} 