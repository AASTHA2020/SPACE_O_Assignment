'use client'

import { memo } from 'react'
import { Clock, CheckCircle, AlertCircle, TrendingUp, Users } from 'lucide-react'

interface TeamMemberStats {
  id: number
  name: string
  tasksCompleted: number
  tasksInProgress: number
  hoursWorked: number
  efficiency: number
  status: 'active' | 'break' | 'offline'
}

const TEAM_STATS: TeamMemberStats[] = [
  {
    id: 1,
    name: 'Member 1',
    tasksCompleted: 8,
    tasksInProgress: 2,
    hoursWorked: 7.5,
    efficiency: 92,
    status: 'active'
  },
  {
    id: 2,
    name: 'Member 2',
    tasksCompleted: 6,
    tasksInProgress: 3,
    hoursWorked: 6.2,
    efficiency: 88,
    status: 'active'
  },
  {
    id: 3,
    name: 'Member 3',
    tasksCompleted: 5,
    tasksInProgress: 1,
    hoursWorked: 5.8,
    efficiency: 85,
    status: 'break'
  },
  {
    id: 4,
    name: 'Member 4',
    tasksCompleted: 9,
    tasksInProgress: 2,
    hoursWorked: 8.0,
    efficiency: 95,
    status: 'active'
  },
  {
    id: 5,
    name: 'Member 5',
    tasksCompleted: 4,
    tasksInProgress: 4,
    hoursWorked: 4.5,
    efficiency: 78,
    status: 'offline'
  }
]

const StatusBadge = memo(({ status }: { status: 'active' | 'break' | 'offline' }) => (
  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
    status === 'active' ? 'bg-green-100 text-green-800' :
    status === 'break' ? 'bg-yellow-100 text-yellow-800' :
    'bg-gray-100 text-gray-800'
  }`}>
    {status.charAt(0).toUpperCase() + status.slice(1)}
  </span>
))

StatusBadge.displayName = 'StatusBadge'

const TeamMemberCard = memo(({ member }: { member: TeamMemberStats }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold text-gray-900">{member.name}</h3>
      <StatusBadge status={member.status} />
    </div>
    
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-1 mb-1">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="text-2xl font-bold text-gray-900">{member.tasksCompleted}</span>
        </div>
        <p className="text-xs text-gray-600">Completed</p>
      </div>
      <div className="text-center">
        <div className="flex items-center justify-center space-x-1 mb-1">
          <AlertCircle className="w-4 h-4 text-orange-600" />
          <span className="text-2xl font-bold text-gray-900">{member.tasksInProgress}</span>
        </div>
        <p className="text-xs text-gray-600">In Progress</p>
      </div>
    </div>
    
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-600" />
          <span className="text-sm text-gray-600">Hours Worked</span>
        </div>
        <span className="font-medium">{member.hoursWorked}h</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-gray-600" />
          <span className="text-sm text-gray-600">Efficiency</span>
        </div>
        <span className={`font-medium ${
          member.efficiency >= 90 ? 'text-green-600' :
          member.efficiency >= 80 ? 'text-yellow-600' :
          'text-red-600'
        }`}>
          {member.efficiency}%
        </span>
      </div>
    </div>
  </div>
))

TeamMemberCard.displayName = 'TeamMemberCard'

const TeamTrackingView = memo(function TeamTrackingView() {
  const totalTasks = TEAM_STATS.reduce((sum, member) => sum + member.tasksCompleted + member.tasksInProgress, 0)
  const completedTasks = TEAM_STATS.reduce((sum, member) => sum + member.tasksCompleted, 0)
  const averageEfficiency = Math.round(TEAM_STATS.reduce((sum, member) => sum + member.efficiency, 0) / TEAM_STATS.length)

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Team Tracking</h2>
        <p className="text-gray-600">Monitor team performance and productivity</p>
      </div>
      
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-blue-900">Total Tasks</h3>
          </div>
          <p className="text-2xl font-bold text-blue-900">{totalTasks}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-900">Completed</h3>
          </div>
          <p className="text-2xl font-bold text-green-900">{completedTasks}</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-purple-900">Avg Efficiency</h3>
          </div>
          <p className="text-2xl font-bold text-purple-900">{averageEfficiency}%</p>
        </div>
      </div>
      
      {/* Team Member Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEAM_STATS.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  )
})

export default TeamTrackingView
