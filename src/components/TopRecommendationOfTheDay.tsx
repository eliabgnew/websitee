import React, { useState, useEffect } from 'react';
import { Award, Star, ExternalLink, Sparkles } from 'lucide-react';
import { getAllTools, type AITool } from '../data/aiToolsData';

// Get top-rated tools from the expanded dataset for daily rotation
const getDailyRecommendations = (): AITool[] => {
  const allTools = getAllTools();
  return allTools
    .filter(tool => tool.starRating >= 4.5) // Only highly rated tools
    .sort((a, b) => b.starRating - a.starRating) // Sort by rating
    .slice(0, 10); // Take top 10
};

function getDailyRecommendation(): AITool {
  // Use current date to get consistent daily rotation
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const dailyTools = getDailyRecommendations();
  const index = dayOfYear % dailyTools.length;
  return dailyTools[index];
}

function renderStars(rating: number) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  return '★'.repeat(fullStars) + (hasHalfStar ? '½' : '') + '☆'.repeat(emptyStars);
}

function TopRecommendationOfTheDay() {
  const [topRecommendation, setTopRecommendation] = useState<AITool | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get today's recommendation from daily rotation
    const dailyTool = getDailyRecommendation();
    setTopRecommendation(dailyTool);
    setLoading(false);
  }, []);

  const handleVisitTool = () => {
    if (topRecommendation) {
      window.open(topRecommendation.websiteUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleLearnMore = () => {
    if (topRecommendation) {
      // Scroll to the tool in the main list or show more info
      const toolName = topRecommendation.name.toLowerCase().replace(/\s+/g, '-');
      window.location.href = `?search=${encodeURIComponent(topRecommendation.name)}`;
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-creed-gold via-creed-goldLight to-creed-gold text-creed-black p-6 rounded-2xl mb-8 shadow-2xl">
        <div className="animate-pulse">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-black/20 rounded-full mr-3"></div>
            <div className="w-64 h-8 bg-black/20 rounded"></div>
          </div>
          <div className="flex items-center">
            <div className="w-16 h-16 bg-black/20 rounded-full mr-4"></div>
            <div className="flex-1">
              <div className="w-48 h-6 bg-black/20 rounded mb-4"></div>
              <div className="w-full h-4 bg-black/20 rounded mb-2"></div>
              <div className="w-3/4 h-4 bg-black/20 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!topRecommendation) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-creed-gold via-creed-goldLight to-creed-gold text-creed-black p-8 rounded-2xl mb-8 shadow-2xl">
      <div className="flex items-center mb-6">
        <span style={{color: '#000000', marginRight: '12px', fontSize: '28px'}}>⭐</span>
        <h2 className="font-bold text-3xl" style={{fontFamily: 'Poppins, sans-serif', margin: 0}}>
          Top Recommendation of the Day
        </h2>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex-shrink-0">
          <img 
            src={topRecommendation.logoUrl} 
            alt={`${topRecommendation.name} logo`}
            className="w-20 h-20 rounded-xl shadow-lg border-2 border-black/20 object-cover"
            onError={(e) => {
              e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiByeD0iMTIiIGZpbGw9IiMxMjI2M0YiLz4KPHRleHQgeD0iNDAiIHk9IjQ1IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+T0k8L3RleHQ+Cjwvc3ZnPgo=';
            }}
          />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-2xl font-bold text-black">
              {topRecommendation.name}
            </h3>
            <div className="flex items-center bg-black/10 px-3 py-1 rounded-full">
              <Award className="w-4 h-4 mr-1" />
              <span className="text-sm font-semibold text-black">
                {renderStars(topRecommendation.starRating)} {topRecommendation.starRating}/5
              </span>
            </div>
          </div>
          
          <p className="text-black/90 text-lg leading-relaxed mb-4">
            {topRecommendation.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-black/10 px-3 py-1 rounded-full">
                <Sparkles className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium text-black capitalize">
                  {topRecommendation.category} • {topRecommendation.subcategory}
                </span>
              </div>
              
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                topRecommendation.pricing === 'free' 
                  ? 'bg-green-500/20 text-green-800' 
                  : topRecommendation.pricing === 'freemium'
                  ? 'bg-blue-500/20 text-blue-800'
                  : 'bg-black/10 text-black'
              }`}>
                {topRecommendation.pricing === 'free' ? 'Free' : 
                 topRecommendation.pricing === 'freemium' ? 'Freemium' : 'Paid'}
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleLearnMore}
                className="px-6 py-2 bg-black/10 hover:bg-black/20 text-black font-medium rounded-lg transition-all duration-300 flex items-center gap-2"
              >
                <Star className="w-4 h-4" />
                Learn More
              </button>
              
              <button
                onClick={handleVisitTool}
                className="px-6 py-2 bg-black hover:bg-black/80 text-creed-gold font-medium rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg"
              >
                <ExternalLink className="w-4 h-4" />
                Explore Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopRecommendationOfTheDay;