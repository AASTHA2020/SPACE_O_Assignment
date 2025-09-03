'use client'

import { useState, useEffect, memo } from 'react'
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react'

// Feature data configuration
const FEATURES = [
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Intelligent time slot management with conflict detection'
  },
  {
    icon: Users,
    title: 'Team Management',
    description: 'Visual team indicators with color-coded member tracking'
  },
  {
    icon: Clock,
    title: 'Flexible Time Slots',
    description: 'Configurable time intervals from 30 minutes to 4 hours'
  },
  {
    icon: CheckCircle,
    title: 'Job Assignment',
    description: 'Streamlined workflow for assigning tasks to team members'
  }
] as const

// Technology stack tags
const TECH_STACK = ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Responsive Design', 'Component Architecture'] as const

// Memoized feature card component
const FeatureCard = memo(({ 
  feature, 
  index, 
  isVisible 
}: { 
  feature: typeof FEATURES[number]
  index: number
  isVisible: boolean 
}) => (
  <div
    className={`bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${
      isVisible ? 'opacity-100' : 'opacity-0'
    }`}
    style={{ transitionDelay: `${index * 100}ms` }}
  >
    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
      <feature.icon className="w-6 h-6 text-primary-600" />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">
      {feature.title}
    </h3>
    <p className="text-gray-600 text-sm leading-relaxed">
      {feature.description}
    </p>
  </div>
))

FeatureCard.displayName = 'FeatureCard'

// Memoized technology tag component
const TechTag = memo(({ tech }: { tech: string }) => (
  <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-primary-200 transition-colors">
    {tech}
  </span>
))

TechTag.displayName = 'TechTag'

const DemoFeatures = memo(function DemoFeatures() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section 
      className={`bg-gradient-to-r from-blue-50 to-indigo-50 p-6 sm:p-8 rounded-lg transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      aria-label="Application features showcase"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
        Key Features
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {FEATURES.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            feature={feature}
            index={index}
            isVisible={isVisible}
          />
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-gray-600 mb-4 text-sm sm:text-base">
          This application demonstrates modern web development practices with:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {TECH_STACK.map((tech) => (
            <TechTag key={tech} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  )
})

export default DemoFeatures 