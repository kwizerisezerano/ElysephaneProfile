'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Star, Store, BarChart3 } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useLanguage } from './LanguageProvider'

interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  image: string
  tags: string[]
  link: string
  github?: string
  featured: boolean
}

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const { theme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'

  const projects: Project[] = [
    {
      id: 1,
      title: t('projects.items.adepr_church.title'),
      description: t('projects.items.adepr_church.description'),
      longDescription: t('projects.items.adepr_church.longDescription'),
      image: '/videos/one.mp4',
      tags: ['Domestic', 'Church', 'Electrical Installation'],
      link: '#',
      featured: true
    },
    {
      id: 2,
      title: t('projects.items.kanzenze_housing.title'),
      description: t('projects.items.kanzenze_housing.description'),
      longDescription: t('projects.items.kanzenze_housing.longDescription'),
      image: '/videos/two.mp4',
      tags: ['Housing', 'Kanzenze', 'Bugesera'],
      link: '#',
      featured: true
    },
    {
      id: 3,
      title: t('projects.items.gihundwe_lighting.title'),
      description: t('projects.items.gihundwe_lighting.description'),
      longDescription: t('projects.items.gihundwe_lighting.longDescription'),
      image: '/videos/three.mp4',
      tags: ['Lighting', 'Power Sockets', 'Gihundwe Church'],
      link: '#',
      featured: true
    },
    {
      id: 4,
      title: t('projects.items.gihundwe_lighting.title'),
      description: t('projects.items.gihundwe_lighting.description'),
      longDescription: t('projects.items.gihundwe_lighting.longDescription'),
      image: '/videos/one.jpeg',
      tags: ['Lighting', 'Power Sockets', 'Gihundwe Church'],
      link: '#',
      featured: true
    },
    {
      id: 5,
      title: t('projects.items.kinazi_motor.title'),
      description: t('projects.items.kinazi_motor.description'),
      longDescription: t('projects.items.kinazi_motor.longDescription'),
      image: '/videos/two.jpeg',
      tags: ['Motor Rewinding', 'Conveyor Belt', 'Kinazi'],
      link: '#',
      featured: true
    },
    {
      id: 6,
      title: t('projects.items.traffic_lights.title'),
      description: t('projects.items.traffic_lights.description'),
      longDescription: t('projects.items.traffic_lights.longDescription'),
      image: '/videos/four.mp4',
      tags: ['Traffic Lights', 'Training', 'Installation'],
      link: '#',
      featured: true
    },
    {
      id: 7,
      title: t('projects.items.server_robot.title'),
      description: t('projects.items.server_robot.description'),
      longDescription: t('projects.items.server_robot.longDescription'),
      image: '/videos/five.mp4',
      tags: ['Robotics', 'Restaurant', 'Final Year Project'],
      link: '#',
      featured: true
    },
    {
      id: 8,
      title: t('projects.items.piping_junction.title'),
      description: t('projects.items.piping_junction.description'),
      longDescription: t('projects.items.piping_junction.longDescription'),
      image: '/videos/six.mp4',
      tags: ['Piping', 'Junction Boxes', 'Electrical Installation'],
      link: '#',
      featured: true
    },
    {
      id: 9,
      title: t('projects.items.pump_maintenance.title'),
      description: t('projects.items.pump_maintenance.description'),
      longDescription: t('projects.items.pump_maintenance.longDescription'),
      image: '/videos/seven.mp4',
      tags: ['Pump Maintenance', 'Electrical', 'Repair'],
      link: '#',
      featured: true
    }
  ]

  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  return (
    <section id="projects" className={`py-20 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t('navigation.projects')}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-volt-500 mx-auto rounded-full mb-4" />
          <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('services.subtitle')}
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden border transition-all duration-300 ${isDark ? 'bg-dark-800 border-dark-700 hover:border-primary-500/50' : 'bg-white border-gray-200 hover:border-primary-500/50 shadow-lg'}`}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Project Image */}
              <div className={`relative min-h-[200px] max-h-[300px] overflow-hidden ${isDark ? 'bg-dark-800' : 'bg-gray-100'}`}>
                {/* Project Image or Video */}
                {/\.(mp4|webm|mov)$/i.test(project.image) ? (
                  <video
                    src={project.image}
                    controls
                    preload="metadata"
                    className="w-full h-auto max-h-[300px] object-contain mx-auto group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto max-h-[300px] object-contain mx-auto group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = parent.querySelector('.image-fallback');
                      if (fallback) fallback.classList.remove('hidden');
                    }
                  }}
                />
                )}
                {/* Fallback Gradient (shown if image fails) */}
                <div 
                  className="image-fallback hidden absolute inset-0 w-full h-full flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, 
                      hsl(${150 + project.id * 30}, 60%, 30%) 0%, 
                      hsl(${180 + project.id * 20}, 50%, 25%) 100%)`
                  }}
                >
                  <div className="text-center">
                    <div 
                      className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center shadow-xl"
                      style={{
                        background: `linear-gradient(135deg, 
                          hsl(${120 + project.id * 40}, 70%, 50%) 0%, 
                          hsl(${160 + project.id * 30}, 60%, 40%) 100%)`
                      }}
                    >
                      <span className="text-4xl font-bold text-white">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 pb-14">
                <div className="flex items-start justify-between mb-3">
                  <h3 className={`text-xl font-bold group-hover:text-primary-400 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {project.title}
                  </h3>
                </div>

                <p className={`text-sm font-medium mb-2 ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                  {project.description}
                </p>

                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.longDescription}
                </p>
              </div>
              
              {/* Featured Badge - Bottom Right */}
              <div className="absolute bottom-4 right-4">
                <div className="bg-primary-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                  <Star className="w-3 h-3 text-white" />
                  {t('projects.featured_badge')}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div className="mt-12">
            <h3 className={`text-2xl font-bold mb-8 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {t('projects.other_title')} <span className="text-gradient">{t('projects.other_title_highlight')}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((project) => {
                // Get icon based on project
                const ProjectIcon = project.id === 7 ? Store : project.id === 8 ? BarChart3 : ArrowUpRight;
                
                return (
                <div
                  key={project.id}
                  className={`group flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 ${isDark ? 'bg-dark-800 border-dark-700 hover:border-primary-500/30' : 'bg-white border-gray-200 hover:border-primary-500/50 shadow-sm'}`}
                >
                  <div className={`w-16 h-16 flex items-center justify-center flex-shrink-0 ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                    <ProjectIcon className="w-8 h-8" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`font-semibold group-hover:text-primary-400 transition-colors truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {project.title}
                      </h4>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`transition-colors ${isDark ? 'text-primary-400 hover:text-primary-300' : 'text-primary-600 hover:text-primary-700'}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                    <p className={`text-sm font-medium mb-1 ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                      {project.description}
                    </p>
                    <p className={`text-sm line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {project.longDescription}
                    </p>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA Buttons - Same style in both modes: primary-500 bg, white text */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-primary-500 hover:bg-primary-600 text-white font-medium transition-all duration-300 shadow-lg shadow-primary-500/25"
          >
            {t('projects.cta_discuss')}
          </Link>
          
        </div>
      </div>
    </section>
  )
}
