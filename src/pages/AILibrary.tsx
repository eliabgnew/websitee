import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Filter,
  Star,
  ArrowRight,
  Loader2,
  ExternalLink,
  Crown,
  Zap,
  MessageSquare,
  Brain,
  Palette,
  Play,
  Code,
  FileText,
  Settings,
  BarChart,
  Users,
  ShoppingCart,
  Lightbulb
} from 'lucide-react';
import TopRecommendationOfTheDay from '../components/TopRecommendationOfTheDay';
import { 
  getAllTools,
  getAllCategories,
  getToolsByCategory,
  getToolsByPricing,
  searchTools,
  getFeaturedTools,
  getTopRatedTools,
  type AITool
} from '../data/aiToolsData';

// Get all tools and categories from the expanded dataset
const allAITools = getAllTools();
const categories = getAllCategories();

// Icon mapping for categories
const iconMap: { [key: string]: React.ReactNode } = {
  'chatbots': <MessageSquare className="w-6 h-6" />,
  'design': <Palette className="w-6 h-6" />,
  'video': <Play className="w-6 h-6" />,
  'writing': <FileText className="w-6 h-6" />,
  'marketing': <Crown className="w-6 h-6" />,
  'productivity': <Settings className="w-6 h-6" />,
  'social': <Users className="w-6 h-6" />,
  'education': <Lightbulb className="w-6 h-6" />,
  'developer': <Code className="w-6 h-6" />,
  'data': <Brain className="w-6 h-6" />,
  'seo': <Zap className="w-6 h-6" />,
  'customer-support': <MessageSquare className="w-6 h-6" />,
  'sales': <ShoppingCart className="w-6 h-6" />,
  'business': <BarChart className="w-6 h-6" />,
  'healthcare': <Settings className="w-6 h-6" />,
  'legal': <FileText className="w-6 h-6" />,
  'research': <Lightbulb className="w-6 h-6" />,
  'creative': <Palette className="w-6 h-6" />,
  'security': <Settings className="w-6 h-6" />,
  'manufacturing': <Settings className="w-6 h-6" />,
  'transportation': <Settings className="w-6 h-6" />,
  'gaming': <Play className="w-6 h-6" />,
  'agriculture': <Settings className="w-6 h-6" />,
  'real-estate': <BarChart className="w-6 h-6" />,
  'food': <Settings className="w-6 h-6" />,
  'fitness': <Settings className="w-6 h-6" />
};

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  return '★'.repeat(fullStars) + (hasHalfStar ? '½' : '') + '☆'.repeat(emptyStars);
};

// Format category name for display
const formatCategoryName = (category: string) => {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const AILibrary: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activePricing, setActivePricing] = useState<'all' | 'free' | 'paid' | 'freemium'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'featured'>('rating');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const toolsPerPage = 20;

  useEffect(() => {
    // Simulate loading time for smooth UX
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Filter and sort tools
  const filteredTools = useMemo(() => {
    let tools = allAITools;

    // Filter by category
    if (activeCategory !== 'all') {
      tools = tools.filter(tool => tool.category === activeCategory);
    }

    // Filter by pricing
    if (activePricing !== 'all') {
      tools = tools.filter(tool => tool.pricing === activePricing);
    }

    // Filter by search term
    if (searchTerm) {
      tools = tools.filter(tool => 
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.subcategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.keyFeatures.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort tools
    switch (sortBy) {
      case 'rating':
        tools = tools.sort((a, b) => b.starRating - a.starRating);
        break;
      case 'name':
        tools = tools.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
        // For the expanded dataset, we'll consider tools with 4.5+ rating as featured
        tools = tools.sort((a, b) => (b.starRating >= 4.5 ? 1 : 0) - (a.starRating >= 4.5 ? 1 : 0));
        break;
    }

    return tools;
  }, [activeCategory, activePricing, searchTerm, sortBy]);

  // Paginate tools
  const totalPages = Math.ceil(filteredTools.length / toolsPerPage);
  const startIndex = (currentPage - 1) * toolsPerPage;
  const paginatedTools = filteredTools.slice(startIndex, startIndex + toolsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getCategoryIcon = (category: string) => {
    return iconMap[category] || <Zap className="w-6 h-6" />;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-creed-black via-creed-dark-gray to-creed-black text-creed-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-creed-gold animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-creed-white mb-2">Loading AI Library...</h2>
          <p className="text-creed-silver">Preparing 1000+ AI tools for you</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-creed-black via-creed-dark-gray to-creed-black text-creed-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-creed-black via-creed-dark-gray to-creed-black border-b border-creed-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-creed-gold via-creed-goldLight to-creed-gold bg-clip-text text-transparent mb-6">
              AI Library
            </h1>
            <p className="text-xl text-creed-silver max-w-3xl mx-auto">
              Discover 100+ powerful AI tools to accelerate your automation workflows. 
              From free resources to premium solutions, find the perfect AI companion for your business needs.
            </p>
            
            {/* Stats */}
            <div className="mt-6 flex justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-creed-gold rounded-full"></div>
                <span className="text-creed-silver">{allAITools.length} Total Tools</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-creed-silver">{allAITools.filter(t => t.pricing === 'free').length} Free Tools</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-creed-gold rounded-full"></div>
                <span className="text-creed-silver">{getFeaturedTools().length} Featured Tools</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Recommendation */}
        <TopRecommendationOfTheDay />

        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-creed-silver w-5 h-5" />
            <input
              type="text"
              placeholder="Search AI tools, categories, or descriptions..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-4 py-4 bg-creed-dark-gray border border-creed-gold/30 rounded-xl text-creed-white placeholder-creed-silver/60 focus:outline-none focus:ring-2 focus:ring-creed-gold focus:border-creed-gold/50 transition-all duration-300 text-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => {
                setActiveCategory('all');
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === 'all'
                  ? 'bg-creed-gold text-creed-black shadow-lg'
                  : 'bg-creed-dark-gray text-creed-silver hover:bg-creed-gold/20 hover:text-creed-gold'
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? 'bg-creed-gold text-creed-black shadow-lg'
                      : 'bg-creed-dark-gray text-creed-silver hover:bg-creed-gold/20 hover:text-creed-gold'
                  }`}
                >
                  {getCategoryIcon(category)}
                  {formatCategoryName(category)}
                </button>
              );
            })}
          </div>

          {/* Additional Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Pricing Filter */}
            <div className="flex bg-creed-dark-gray rounded-lg p-1 border border-creed-gold/20">
              <button
                onClick={() => {
                  setActivePricing('all');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                  activePricing === 'all'
                    ? 'bg-creed-gold text-creed-black shadow-lg'
                    : 'text-creed-silver hover:text-creed-gold'
                }`}
              >
                All ({filteredTools.length})
              </button>
              <button
                onClick={() => {
                  setActivePricing('free');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                  activePricing === 'free'
                    ? 'bg-creed-gold text-creed-black shadow-lg'
                    : 'text-creed-silver hover:text-creed-gold'
                }`}
              >
                Free ({allAITools.filter(t => t.pricing === 'free').length})
              </button>
              <button
                onClick={() => {
                  setActivePricing('freemium');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                  activePricing === 'freemium'
                    ? 'bg-creed-gold text-creed-black shadow-lg'
                    : 'text-creed-silver hover:text-creed-gold'
                }`}
              >
                Freemium ({allAITools.filter(t => t.pricing === 'freemium').length})
              </button>
              <button
                onClick={() => {
                  setActivePricing('paid');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                  activePricing === 'paid'
                    ? 'bg-creed-gold text-creed-black shadow-lg'
                    : 'text-creed-silver hover:text-creed-gold'
                }`}
              >
                Paid ({allAITools.filter(t => t.pricing === 'paid').length})
              </button>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-creed-silver" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'rating' | 'featured')}
                className="bg-creed-dark-gray border border-creed-gold/30 rounded-lg px-3 py-2 text-creed-white focus:outline-none focus:ring-2 focus:ring-creed-gold"
              >
                <option value="rating">Sort by Rating</option>
                <option value="name">Sort by Name</option>
                <option value="featured">Featured First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {paginatedTools.map((tool) => (
            <div
              key={tool.id}
              className="bg-gradient-to-br from-creed-dark-gray to-creed-black border border-creed-gold/20 rounded-xl p-6 hover:border-creed-gold/40 transition-all duration-300 hover:shadow-2xl hover:shadow-creed-gold/20 group flex flex-col h-[320px]"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-creed-gold/20 to-creed-gold/10 rounded-lg border border-creed-gold/30 flex-shrink-0">
                  <div className="text-creed-gold">
                    {getCategoryIcon(tool.category)}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {tool.starRating >= 4.7 && (
                    <div className="px-2 py-1 bg-creed-gold/20 text-creed-gold text-xs font-medium rounded-full border border-creed-gold/30">
                      Top Rated
                    </div>
                  )}
                  <div className={`px-2 py-1 text-xs font-medium rounded-full border ${
                    tool.pricing === 'free'
                      ? 'bg-green-500/20 text-green-400 border-green-500/30'
                      : tool.pricing === 'freemium'
                      ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                      : 'bg-creed-gold/20 text-creed-gold border-creed-gold/30'
                  }`}>
                    {tool.pricing === 'free' ? 'Free' : tool.pricing === 'freemium' ? 'Freemium' : 'Paid'}
                  </div>
                </div>
              </div>

              {/* Content - Takes available space */}
              <div className="flex-1 mb-4">
                <h3 className="text-lg font-bold text-creed-white mb-2 group-hover:text-creed-gold transition-colors duration-300 line-clamp-1">
                  {tool.name}
                </h3>
                <p className="text-creed-silver text-sm mb-3 leading-relaxed">
                  {tool.description}
                </p>
                <div className="text-xs text-creed-gold font-medium mb-3">
                  {formatCategoryName(tool.category)}
                  {tool.subcategory && (
                    <span className="text-creed-silver/60"> • {tool.subcategory}</span>
                  )}
                </div>
                
                {/* Star Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="text-creed-gold text-sm font-bold">
                    {renderStars(tool.starRating)} {tool.starRating}/5
                  </div>
                  {tool.starRating >= 4.5 && (
                    <div className="px-2 py-1 bg-creed-gold/20 text-creed-gold text-xs font-medium rounded-full border border-creed-gold/30">
                      Top Rated
                    </div>
                  )}
                </div>
              </div>

              {/* Footer - Always at bottom */}
              <div className="mt-auto">
                {tool.websiteUrl && (
                  <a
                    href={tool.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-end gap-1 text-creed-gold hover:text-creed-goldLight transition-colors duration-300 text-sm font-medium group/btn"
                  >
                    Try Now
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredTools.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-creed-silver/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-creed-silver mb-2">No tools found</h3>
            <p className="text-creed-silver/60">Try adjusting your search terms or filter criteria</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-creed-dark-gray text-creed-silver rounded-lg hover:bg-creed-gold/20 hover:text-creed-gold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  currentPage === page
                    ? 'bg-creed-gold text-creed-black shadow-lg'
                    : 'bg-creed-dark-gray text-creed-silver hover:bg-creed-gold/20 hover:text-creed-gold'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-creed-dark-gray text-creed-silver rounded-lg hover:bg-creed-gold/20 hover:text-creed-gold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-creed-dark-gray to-creed-black rounded-2xl p-8 border border-creed-gold/20 text-center">
          <h2 className="text-3xl font-bold text-creed-white mb-4">
            Ready to Automate Your AI Workflow?
          </h2>
          <p className="text-creed-silver mb-8 max-w-2xl mx-auto">
            Let us help you integrate these powerful AI tools into your business processes for maximum efficiency and growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/templates"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-creed-gold to-creed-goldDark text-creed-black font-semibold rounded-lg hover:from-creed-goldDark hover:to-creed-gold hover:shadow-2xl hover:shadow-creed-gold/40 hover:border-2 hover:border-creed-gold/70 transition-all duration-500 ease-in-out transform hover:-translate-y-1"
            >
              Explore Templates
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <a
              href="https://calendly.com/eliabg-new/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-creed-gold text-creed-gold font-semibold rounded-lg hover:bg-creed-gold hover:text-creed-black transition-all duration-300 transform hover:-translate-y-1"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AILibrary;