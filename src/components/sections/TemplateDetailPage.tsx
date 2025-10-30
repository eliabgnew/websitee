import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '../ui/Button';
import { templates, Template } from '../../data/templatesData';

const TemplateDetailPage: React.FC = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const template = templates.find(t => t.id === templateId);

  useEffect(() => {
    if (template) {
      // Update SEO metadata for individual template
      document.title = `${template.title} | Creed Automations — Trending 2025 Automation`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', 
        `${template.description} - Professional automation solution by Creed Automations. Implementation time: ${template.estimatedTime}`);
      document.querySelector('meta[name="keywords"]')?.setAttribute('content', 
        `${template.title.toLowerCase()}, automation template, Creed Automations, ${template.category.toLowerCase()} automation, 2025 automation trends`);
      
      // Update Open Graph meta tags
      const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
      const ogDescription = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
      const ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement;
      
      if (ogTitle) ogTitle.setAttribute('content', `${template.title} | Creed Automations`);
      if (ogDescription) ogDescription.setAttribute('content', `${template.description} - Professional automation solution by Creed Automations.`);
      if (ogUrl) ogUrl.setAttribute('content', `https://creedautomations.com/templates/${template.id}`);
      
      // Update Twitter meta tags
      const twitterTitle = document.querySelector('meta[name="twitter:title"]') as HTMLMetaElement;
      const twitterDescription = document.querySelector('meta[name="twitter:description"]') as HTMLMetaElement;
      
      if (twitterTitle) twitterTitle.setAttribute('content', `${template.title} | Creed Automations`);
      if (twitterDescription) twitterDescription.setAttribute('content', `${template.description} - Professional automation solution by Creed Automations.`);
    }
  }, [template]);

  if (!template) {
    return (
      <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Template Not Found</h1>
          <p className="text-gray-300 mb-8">The automation template you're looking for doesn't exist.</p>
          <Button
            variant="accent"
            onClick={() => window.history.back()}
            className="btn-hover-glow"
          >
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Low': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'High': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Very High': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const businessBenefits = [
    "Streamline repetitive tasks and workflows",
    "Reduce manual errors and increase accuracy", 
    "Save 10+ hours per week on routine operations",
    "Scale your business processes efficiently",
    "Improve team productivity and focus",
    "Real-time monitoring and analytics",
    "Enhanced data-driven decision making",
    "Improved customer experience"
  ];

  return (
    <div className="min-h-screen bg-[#1C1C1C] overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1C1C1C]/95 backdrop-blur-md border-b border-yellow-400/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-black font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Creed Automations</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-300 hover:text-yellow-400 transition-all duration-300">Home</Link>
              <Link to="/#templates" className="text-gray-300 hover:text-yellow-400 transition-all duration-300">Templates</Link>
              <Link to="/#calculator" className="text-gray-300 hover:text-yellow-400 transition-all duration-300">Calculator</Link>
            </div>

            <Button
              variant="accent"
              onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
              className="btn-hover-glow"
            >
              Book Demo
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-[#1C1C1C] via-[#1C1C1C] to-[#1C1C1C] relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-20 w-64 h-64 border border-yellow-400/20 rounded-full animate-rotate"></div>
            <div className="absolute bottom-20 right-20 w-48 h-48 border border-gray-400/20 rounded-full animate-rotate" style={{animationDirection: 'reverse', animationDuration: '35s'}}></div>
          </div>

          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              {/* Breadcrumb */}
              <div className="flex items-center justify-center space-x-2 mb-6">
                <Link to="/" className="text-gray-300 hover:text-yellow-400">Home</Link>
                <span className="text-gray-300">→</span>
                <Link to="/#templates" className="text-gray-300 hover:text-yellow-400">Templates</Link>
                <span className="text-gray-300">→</span>
                <span className="text-yellow-400">{template.title}</span>
              </div>

              {/* Template Icon and Title */}
              <div className="mb-8">
                <div className="text-8xl mb-6 animate-float">{template.icon}</div>
                <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4">
                  {template.title}
                </h1>
                <div className="flex items-center justify-center space-x-4 mb-6 flex-wrap gap-2">
                  <span className="px-4 py-2 bg-yellow-400/20 text-yellow-400 rounded-full font-medium">
                    {template.category}
                  </span>
                  <span className={`px-4 py-2 rounded-full font-medium border ${getComplexityColor(template.complexity)}`}>
                    {template.complexity} Complexity
                  </span>
                  <span className="text-gray-300">
                    <strong>Est. Time:</strong> {template.estimatedTime}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                {template.description}
              </p>

              {/* Target Audience */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 mb-8 border border-gray-700/50">
                <h3 className="text-lg font-semibold text-yellow-400 mb-3">Target Audience & Use Cases</h3>
                <p className="text-gray-300 leading-relaxed">{template.targetAudience}</p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                  className="transform hover:scale-105 transition-all duration-500 ease-in-out btn-hover-glow"
                >
                  Request Custom Implementation
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                  className="transform hover:scale-105 transition-all duration-500 ease-in-out btn-hover-glow"
                >
                  Book Live Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-b from-[#1C1C1C] to-[#1C1C1C]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-center text-white mb-12">
                Key Features & Technologies
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-6">Core Features</h3>
                  <div className="space-y-4">
                    {template.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <span className="text-yellow-400 text-lg mt-1">✓</span>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-6">Business Benefits</h3>
                  <div className="space-y-4">
                    {businessBenefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <span className="text-yellow-400 text-lg mt-1">●</span>
                        <span className="text-gray-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Implementation Steps */}
        <section className="py-16 bg-gradient-to-b from-[#1C1C1C] to-[#1C1C1C]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center text-white mb-12">
                Implementation Process
              </h2>
              
              <div className="space-y-6">
                {template.steps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-6 bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700/50 hover:border-yellow-400/40 transition-all duration-500"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 text-black rounded-full flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-semibold text-yellow-400 mb-2">{step}</h3>
                      <p className="text-gray-300">Step {index + 1} of {template.steps.length} - Professional implementation with ongoing support.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="py-16 bg-gradient-to-b from-[#1C1C1C] to-[#1C1C1C]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center text-white mb-12">
                Technical Architecture
              </h2>
              
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50">
                <h3 className="text-2xl font-bold text-yellow-400 mb-6">System Nodes</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {template.nodes.map((node, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-4 bg-gray-700/30 rounded-lg border border-gray-600/30"
                    >
                      <div className="w-3 h-3 bg-yellow-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300">{node}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-gray-700/20 rounded-lg border border-gray-600/30">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <strong className="text-yellow-400">Architecture Note:</strong> This system consists of {template.nodes.length} interconnected nodes 
                    that work together to deliver the complete automation solution. Each node is designed for scalability, 
                    reliability, and can be independently monitored and maintained.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-gradient-to-br from-[#1C1C1C] to-[#1C1C1C]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Deploy This Automation System?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Get a personalized demo and custom implementation quote for your specific business needs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                  className="transform hover:scale-105 transition-all duration-500 ease-in-out btn-hover-glow"
                >
                  Book Custom Demo
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                  className="transform hover:scale-105 transition-all duration-500 ease-in-out btn-hover-glow"
                >
                  Request Implementation Quote
                </Button>
              </div>
              
              <p className="mt-8 text-gray-300">
                <Link to="/#templates" className="text-yellow-400 hover:text-yellow-300 transition-colors">
                  ← Back to All Automation Templates
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TemplateDetailPage;