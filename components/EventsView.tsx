'use client'

import { memo } from 'react'
import { Calendar, Clock, MapPin, User } from 'lucide-react'

interface Event {
  id: number
  title: string
  date: string
  time: string
  location: string
  attendees: number
  type: 'meeting' | 'appointment' | 'task'
}

const SAMPLE_EVENTS: Event[] = [
  {
    id: 1,
    title: 'Team Meeting',
    date: '2024-11-15',
    time: '10:00 AM',
    location: 'Conference Room A',
    attendees: 8,
    type: 'meeting'
  },
  {
    id: 2,
    title: 'Client Consultation',
    date: '2024-11-15',
    time: '2:00 PM',
    location: 'Office 201',
    attendees: 3,
    type: 'appointment'
  },
  {
    id: 3,
    title: 'Project Review',
    date: '2024-11-16',
    time: '9:00 AM',
    location: 'Virtual',
    attendees: 5,
    type: 'meeting'
  },
  {
    id: 4,
    title: 'Training Session',
    date: '2024-11-16',
    time: '3:00 PM',
    location: 'Training Room',
    attendees: 12,
    type: 'task'
  }
]

const EventCard = memo(({ event }: { event: Event }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-3">
      <h3 className="font-semibold text-gray-900">{event.title}</h3>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        event.type === 'meeting' ? 'bg-blue-100 text-blue-800' :
        event.type === 'appointment' ? 'bg-green-100 text-green-800' :
        'bg-purple-100 text-purple-800'
      }`}>
        {event.type}
      </span>
    </div>
    
    <div className="space-y-2 text-sm text-gray-600">
      <div className="flex items-center space-x-2">
        <Calendar className="w-4 h-4" />
        <span>{event.date}</span>
      </div>
      <div className="flex items-center space-x-2">
        <Clock className="w-4 h-4" />
        <span>{event.time}</span>
      </div>
      <div className="flex items-center space-x-2">
        <MapPin className="w-4 h-4" />
        <span>{event.location}</span>
      </div>
      <div className="flex items-center space-x-2">
        <User className="w-4 h-4" />
        <span>{event.attendees} attendees</span>
      </div>
    </div>
  </div>
))

EventCard.displayName = 'EventCard'

const EventsView = memo(function EventsView() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Events</h2>
        <p className="text-gray-600">Manage and view all scheduled events</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SAMPLE_EVENTS.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <button
          onClick={() => alert('Add New Event functionality would be implemented here')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Add New Event
        </button>
      </div>
    </div>
  )
})

export default EventsView
