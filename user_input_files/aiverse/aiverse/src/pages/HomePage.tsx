import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Filter, Grid, List, Star, Award } from 'lucide-react'
import { supabase, Tool } from '../lib/supabase'
import ToolCard from '../components/ToolCard'
import TopRecommendationOfTheDay from '../components/TopRecommendationOfTheDay'
import NewToolsThisMonth from '../components/NewToolsThisMonth'
import SearchBar from '../components/SearchBar'
import LoadingSpinner from '../components/LoadingSpinner'

type SortOption = 'popularity' | 'alphabetical' | 'newest'
type ViewMode = 'grid' | 'list'

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [tools, setTools] = useState<Tool[]>([])
  const [filteredTools, setFilteredTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState<SortOption>('popularity') // Default to popularity
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false)
  
  const category = searchParams.get('category')
  const toolsPerPage = 30

  useEffect(() => {
    loadTools()
  }, [])

  useEffect(() => {
    filterAndSortTools()
  }, [tools, searchQuery, category, sortBy, showFeaturedOnly])

  useEffect(() => {
    // Update search params when search query changes
    if (searchQuery) {
      setSearchParams(prev => {
        const newParams = new URLSearchParams(prev)
        newParams.set('search', searchQuery)
        return newParams
      })
    } else {
      setSearchParams(prev => {
        const newParams = new URLSearchParams(prev)
        newParams.delete('search')
        return newParams
      })
    }
  }, [searchQuery, setSearchParams])

  async function loadTools() {
    try {
      // Default sort by popularity_score (highest first)
      const { data, error } = await supabase
        .from('tools')
        .select('*')
        .order('popularity_score', { ascending: false })

      if (error) throw error
      setTools(data || [])
    } catch (error) {
      console.error('Error loading tools:', error)
    } finally {
      setLoading(false)
    }
  }

  function filterAndSortTools() {
    let filtered = [...tools]

    // Filter by category
    if (category) {
      filtered = filtered.filter(tool => 
        tool.category.toLowerCase().replace(' ', '-') === category
      )
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(tool => 
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query)
      )
    }

    // Filter by featured status (tools with score > 8.0 for "Most Popular")
    if (showFeaturedOnly) {
      filtered = filtered.filter(tool => tool.popularity_score >= 8.0)
    }

    // Enhanced sorting logic: New tools first, then mid-tier, then classic popular tools
    switch (sortBy) {
      case 'popularity':
        filtered.sort((a, b) => {
          // Define classic popular tools (ChatGPT, Grammarly, Midjourney, etc.)
          const classicTools = ['ChatGPT', 'Grammarly', 'Midjourney', 'Adobe Photoshop', 'AWS AI']
          const aIsClassic = classicTools.some(classic => a.name.includes(classic))
          const bIsClassic = classicTools.some(classic => b.name.includes(classic))
          
          // New tools (created in 2025) get highest priority
          const aIsNew = new Date(a.created_at || '').getFullYear() === 2025
          const bIsNew = new Date(b.created_at || '').getFullYear() === 2025
          
          // Sorting priority: New tools > Mid-tier tools > Classic tools
          if (aIsNew && !bIsNew) return -1
          if (!aIsNew && bIsNew) return 1
          if (!aIsClassic && bIsClassic) return -1
          if (aIsClassic && !bIsClassic) return 1
          
          // Within same tier, sort by popularity score
          return (b.popularity_score || 0) - (a.popularity_score || 0)
        })
        break
      case 'alphabetical':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'newest':
        filtered.sort((a, b) => new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime())
        break
    }

    setFilteredTools(filtered)
    setCurrentPage(1) // Reset to first page when filters change
  }

  // Pagination
  const totalPages = Math.ceil(filteredTools.length / toolsPerPage)
  const startIndex = (currentPage - 1) * toolsPerPage
  const endIndex = startIndex + toolsPerPage
  const currentTools = filteredTools.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar with Category Filter */}
        <div className="mb-8">
          <div className="search-filter-container max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <SearchBar 
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  placeholder="Search AI tools by name, description, or category..."
                />
              </div>
              <div className="md:w-64">
                <select
                  value={category || ''}
                  onChange={(e) => {
                    if (e.target.value) {
                      setSearchParams({ category: e.target.value })
                    } else {
                      setSearchParams({})
                    }
                  }}
                  className="w-full px-4 py-4 text-lg border border-gray-300 rounded-2xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-shadow"
                >
                  <option value="">Filter by Category</option>
                  <option value="artificial-intelligence">Artificial Intelligence</option>
                  <option value="productivity">Productivity</option>
                  <option value="marketing">Marketing</option>
                  <option value="design">Design</option>
                  <option value="writing">Writing</option>
                  <option value="video">Video</option>
                  <option value="developer-tools">Developer Tools</option>
                  <option value="education">Education</option>
                  <option value="social-media">Social Media</option>
                  <option value="content-creation">Content Creation</option>
                  <option value="seo">SEO</option>
                  <option value="chatbots">Chatbots</option>
                  <option value="data-analysis">Data Analysis</option>
                  <option value="e-commerce">E-commerce</option>
                  <option value="research">Research</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Top Recommendation of the Day - only show on homepage without filters */}
        {!category && !searchQuery && (
          <div className="mb-8">
            <TopRecommendationOfTheDay />
          </div>
        )}

        {/* New Tools This Month Section - only show on homepage without filters */}
        {!category && !searchQuery && (
          <div className="mb-8">
            <NewToolsThisMonth />
          </div>
        )}

        {/* Filter and Sort Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-poppins font-bold text-gray-900">
              {category 
                ? `${category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')} Tools` 
                : searchQuery 
                ? `Search Results for "${searchQuery}"` 
                : 'All AI Tools'
              }
            </h1>
            <span className="text-sm text-gray-500">
              ({filteredTools.length} tools)
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Sort Dropdown - Single unified sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2 border-2 border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-medium"
            >
              <option value="popularity">Sort by: Most Popular</option>
              <option value="newest">Sort by: Newest</option>
              <option value="alphabetical">Sort by: Alphabetical</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex border-2 border-gray-300 rounded-full overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'text-gray-400 hover:text-gray-600'}`}
                title="Grid view"
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-400 hover:text-gray-600'}`}
                title="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tools Grid/List */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-poppins font-medium text-gray-900 mb-2">
              No tools found
            </h3>
            <p className="text-gray-500 mb-4">
              {searchQuery 
                ? `No tools match your search for "${searchQuery}"` 
                : category 
                ? `No tools found in the ${category} category` 
                : 'No tools available'
              }
            </p>
            {(searchQuery || category || showFeaturedOnly) && (
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSearchParams({})
                  setShowFeaturedOnly(false)
                }}
                className="btn-standard btn-purple text-sm"
              >
                Clear filters and see all tools
              </button>
            )}
          </div>
        ) : (
          <>
            <div className={`
              ${viewMode === 'grid' 
                ? 'tools-grid' 
                : 'space-y-4'
              }
            `}>
              {currentTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} viewMode={viewMode} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-col items-center space-y-4">
                {/* Page Info */}
                <div className="text-sm text-gray-500">
                  Page {currentPage} of {totalPages} • Showing {startIndex + 1}-{Math.min(endIndex, filteredTools.length)} of {filteredTools.length} tools
                </div>
                
                {/* Pagination Controls */}
                <nav className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border-2 border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    const pageNum = currentPage <= 3 ? i + 1 : currentPage - 2 + i
                    if (pageNum > totalPages) return null
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                          currentPage === pageNum
                            ? 'bg-purple-600 text-white'
                            : 'text-gray-500 bg-white border-2 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  })}
                  
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="px-3 py-2 text-sm font-medium text-gray-500">...</span>
                      <button
                        onClick={() => handlePageChange(totalPages)}
                        className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border-2 border-gray-300 rounded-full hover:bg-gray-50"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border-2 border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </nav>
                
                {/* Jump to Page */}
                {totalPages > 10 && (
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Jump to page:</span>
                    <input
                      type="number"
                      min="1"
                      max={totalPages}
                      value={currentPage}
                      onChange={(e) => {
                        const page = parseInt(e.target.value)
                        if (page >= 1 && page <= totalPages) {
                          handlePageChange(page)
                        }
                      }}
                      className="w-16 px-2 py-1 text-sm border border-gray-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default HomePage