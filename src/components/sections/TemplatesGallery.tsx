import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import { templates, Template } from '../../data/templatesData';

const TemplatesGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showLiveDemo, setShowLiveDemo] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const categories = ['All', 'Marketing', 'Sales', 'Research', 'Operations', 'Support', 'Security'];

  const filteredTemplates = selectedCategory === 'All' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Low': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'High': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Very High': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      default: return 'text-creed-silver bg-creed-silver/10 border-creed-silver/20';
    }
  };

  return (
    <section id="templates-section" className="py-16 bg-gradient-to-b from-[#1C1C1C] via-[#1C1C1C] to-[#1C1C1C] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-72 h-72 border border-creed-gold/20 rounded-full animate-rotate"></div>
        <div className="absolute bottom-20 left-10 w-56 h-56 border border-creed-silver/20 rounded-full animate-rotate" style={{animationDirection: 'reverse', animationDuration: '45s'}}></div>
        <div className="absolute top-1/3 left-1/4 w-40 h-40 border border-creed-goldLight/20 rounded-full animate-float" style={{animationDelay: '6s'}}></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8 animate-fade-in-up">
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Automation Templates
            </h2>
            {!showAll && (
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-6">
                Explore cutting-edge automation systems that are transforming industries. Click "Show All Templates" to view our complete collection with detailed implementation steps and technical guidance.
              </p>
            )}
            
            {showAll && (
              <div className="mb-8">
                <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-4">
                  Explore cutting-edge automation systems that are transforming industries. Each template includes detailed steps, 
                  technical nodes, and implementation guidance for immediate deployment.
                </p>
                <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium border border-yellow-500/40">
                  <span>🎯</span>
                  <span>{templates.length} Ready-to-Deploy Templates</span>
                </div>
              </div>
            )}
          </div>

          {/* Filter and Demo Toggle - Only show when showAll is true */}
          {showAll && (
            <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-6 animate-fade-in-up">
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-1000 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-lg shadow-yellow-400/25'
                        : 'bg-gray-800/50 text-gray-300 border border-gray-600/30 hover:border-yellow-400/50 hover:text-yellow-400'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showLiveDemo}
                    onChange={(e) => setShowLiveDemo(e.target.checked)}
                    className="w-5 h-5 text-yellow-400 bg-gray-800 border-gray-600 rounded focus:ring-yellow-400 focus:ring-2"
                  />
                  <span className="text-gray-300 font-medium">Show Live Demo Examples</span>
                </label>
              </div>
            </div>
          )}

          {/* Templates Display */}
          <div className="animate-fade-in-up">
            {/* Default view - Show 3 templates */}
            {!showAll && (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                  {filteredTemplates.slice(0, 3).map((template, index) => (
                    <div
                      key={template.id}
                      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-700/50 hover:border-yellow-400/50 hover:shadow-yellow-400/20 transition-all duration-1000 transform hover:scale-105 animate-scale-in group"
                      style={{animationDelay: `${index * 0.1}s`}}
                    >
                      {/* Icon and Title */}
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="text-5xl animate-float group-hover:animate-pulse">{template.icon}</div>
                        <div>
                          <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent mb-2">
                            {template.title}
                          </h3>
                          <span className="px-3 py-1 bg-yellow-400/20 text-yellow-400 rounded-full text-sm font-medium">
                            {template.category}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {template.description}
                      </p>

                      {/* Target Audience */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-yellow-400 mb-2">Target Audience:</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {template.targetAudience}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-yellow-400 mb-3">Key Features & Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {template.features.slice(0, 3).map((feature, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-gray-800/70 text-gray-300 rounded-full text-xs border border-gray-600/20"
                            >
                              {feature}
                            </span>
                          ))}
                          {template.features.length > 3 && (
                            <span className="px-3 py-1 bg-gray-800/70 text-gray-500 rounded-full text-xs">
                              +{template.features.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-300">
                            <strong>Time:</strong> {template.estimatedTime}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getComplexityColor(template.complexity)}`}>
                            {template.complexity}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        <Link to={`/templates/${template.id}`} className="flex-1">
                          <Button
                            variant="accent"
                            size="sm"
                            className="w-full btn-hover-glow"
                          >
                            View Workflow
                          </Button>
                        </Link>
                        <Button
                          variant="primary"
                          size="sm"
                          className="flex-1 btn-hover-glow"
                          onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                        >
                          Request Demo
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Show All Button */}
                <div className="text-center mb-8">
                  <Button
                    variant="accent"
                    size="lg"
                    onClick={() => setShowAll(true)}
                    className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg shadow-yellow-500/50 hover:shadow-yellow-400/70 hover:shadow-xl"
                  >
                    Show All {templates.length} Templates
                  </Button>
                </div>
              </>
            )}

            {/* Full view - Show all templates */}
            {showAll && (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                  {filteredTemplates.map((template, index) => (
                    <div
                      key={template.id}
                      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-700/50 hover:border-yellow-400/50 hover:shadow-yellow-400/20 transition-all duration-1000 transform hover:scale-105 animate-scale-in group"
                      style={{animationDelay: `${index * 0.1}s`}}
                    >
                      {/* Icon and Title */}
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="text-5xl animate-float group-hover:animate-pulse">{template.icon}</div>
                        <div>
                          <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent mb-2">
                            {template.title}
                          </h3>
                          <span className="px-3 py-1 bg-yellow-400/20 text-yellow-400 rounded-full text-sm font-medium">
                            {template.category}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {template.description}
                      </p>

                      {/* Target Audience */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-yellow-400 mb-2">Target Audience:</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {template.targetAudience}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-yellow-400 mb-3">Key Features & Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {template.features.map((feature, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-gray-800/70 text-gray-300 rounded-full text-xs border border-gray-600/20"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Implementation Steps Preview */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-yellow-400 mb-2">Implementation Steps:</h4>
                        <div className="space-y-1">
                          {template.steps.slice(0, 3).map((step, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <span className="text-yellow-400 text-xs mt-1 font-bold">{idx + 1}.</span>
                              <span className="text-xs text-gray-400 leading-relaxed">{step}</span>
                            </div>
                          ))}
                          {template.steps.length > 3 && (
                            <div className="text-xs text-gray-500 mt-1">
                              +{template.steps.length - 3} more steps...
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Technical Nodes Preview */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-yellow-400 mb-2">Key Nodes:</h4>
                        <div className="flex flex-wrap gap-1">
                          {template.nodes.slice(0, 4).map((node, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-gray-700/70 text-gray-400 rounded text-xs border border-gray-600/30"
                            >
                              {node.replace(' Node', '')}
                            </span>
                          ))}
                          {template.nodes.length > 4 && (
                            <span className="px-2 py-1 bg-gray-800/70 text-gray-500 rounded text-xs">
                              +{template.nodes.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-300">
                            <strong>Time:</strong> {template.estimatedTime}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getComplexityColor(template.complexity)}`}>
                            {template.complexity}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        <Link to={`/templates/${template.id}`} className="flex-1">
                          <Button
                            variant="accent"
                            size="sm"
                            className="w-full btn-hover-glow"
                          >
                            View Workflow
                          </Button>
                        </Link>
                        <Button
                          variant="primary"
                          size="sm"
                          className="flex-1 btn-hover-glow"
                          onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                        >
                          Request Demo
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Show Less Button */}
                <div className="text-center mb-8">
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => setShowAll(false)}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold transform hover:scale-105 transition-all duration-300 border border-gray-600 hover:border-gray-500"
                  >
                    Show Less Templates
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* Bottom CTA Section - Only show when showAll is true */}
          {showAll && (
            <div className="text-center bg-gradient-to-br from-gray-900 to-black rounded-2xl p-12 border border-yellow-400/20 shadow-2xl animate-fade-in-up">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready-to-Deploy Automation Systems
              </h3>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Each template includes complete implementation steps, technical architecture, 
                and can be customized for your specific business needs during our live demo.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => {
                    const element = document.getElementById('calculator');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="transform hover:scale-105 transition-all duration-1000 btn-hover-glow"
                >
                  Request Custom Implementation
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                  className="transform hover:scale-105 transition-all duration-1000 btn-hover-glow"
                >
                  Book Free Demo
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    const element = document.getElementById('ai-agent');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="transform hover:scale-105 transition-all duration-1000 btn-hover-glow"
                >
                  See System in Action
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TemplatesGallery;