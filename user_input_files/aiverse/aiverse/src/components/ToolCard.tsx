import React, { useState } from 'react'
import { ExternalLink, Star, Heart, Award } from 'lucide-react'
import { Tool } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'

interface ToolCardProps {
  tool: Tool
  viewMode: 'grid' | 'list'
}

function ToolCard({ tool, viewMode }: ToolCardProps) {
  const { user } = useAuth()
  const [isFavorited, setIsFavorited] = useState(false)
  const [imageError, setImageError] = useState(false)

  const handleFavoriteToggle = async () => {
    if (!user) {
      return
    }
    setIsFavorited(!isFavorited)
  }

  const handleToolClick = () => {
    window.open(tool.link, '_blank', 'noopener,noreferrer')
  }

  const handleImageError = () => {
    setImageError(true)
  }

  // Clean description by removing redundant AI references
  const cleanDescription = tool.description
    .replace(/artificial intelligence/gi, '')
    .replace(/\bAI\b/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  // List view layout
  if (viewMode === 'list') {
    return (
      <div className="tool-card-list">
        <div className="flex items-center space-x-4 w-full">
          {/* Logo */}
          <div className="flex-shrink-0">
            {!imageError && tool.logo_url ? (
              <img
                src={tool.logo_url}
                alt={`${tool.name} logo`}
                className="card-icon"
                onError={handleImageError}
                loading="lazy"
              />
            ) : (
              <div className="logo-fallback">
                {tool.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Tool Name */}
            <div className="flex items-center mb-2">
              <h3 className="card-title mr-3">
                {tool.name}
              </h3>
            </div>
            
            {/* Description */}
            <p className="card-description mb-3">
              {cleanDescription}
            </p>
            
            {/* Bottom Row: Category and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="category-badge">
                  {tool.category === 'Artificial Intelligence' ? 'AI Tools' : tool.category}
                </span>
              </div>
              
              {/* Visit Button */}
              <button
                onClick={handleToolClick}
                className="visit-button"
                title={`Visit ${tool.name}`}
                aria-label={`Visit ${tool.name} website`}
              >
                Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Grid view - EXACT STRUCTURE AS SPECIFIED
  return (
    <div className="tool-card">
      <div className="card-header">
        {!imageError && tool.logo_url ? (
          <img
            src={tool.logo_url}
            alt={`${tool.name} logo`}
            className="card-icon"
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          <div className="logo-fallback">
            {tool.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="card-content">
          <h3 className="card-title">{tool.name}</h3>
          <p className="card-description">
            {cleanDescription}
          </p>
        </div>
      </div>
      <div className="card-footer">
        <button
          onClick={handleToolClick}
          className="visit-button"
          title={`Visit ${tool.name}`}
          aria-label={`Visit ${tool.name} website`}
        >
          Visit
        </button>
      </div>
    </div>
  )
}

export default ToolCard