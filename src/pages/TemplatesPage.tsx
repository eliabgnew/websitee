import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import TemplatesGallery from '../components/sections/TemplatesGallery';
import Button from '../components/ui/Button';

const TemplatesPage: React.FC = () => {
  useEffect(() => {
    // Update SEO metadata for templates page
    document.title = 'Automation Templates | Creed Automations — Ready-Made Systems';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 
      'Explore 10 ready-made automation templates from Creed Automations — AI lead scrapers, customer service bots, and more. See what your business could automate next.');
    document.querySelector('meta[name="keywords"]')?.setAttribute('content', 
      'automation templates, ai workflow examples, lead generation automation, GPT automation systems, Creed Automations, ready-made templates');
  }, []);

  return (
    <div className="min-h-screen bg-creed-black">
      {/* Header */}
      <div className="bg-gradient-to-r from-creed-black via-creed-dark-gray to-creed-black border-b border-creed-gold/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-creed-silver hover:text-creed-gold transition-all duration-300">
                ← Back to Home
              </Link>
              <div className="h-4 w-px bg-creed-silver/30"></div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-creed-gold to-creed-goldLight bg-clip-text text-transparent">
                Automation Templates
              </h1>
            </div>
            <Button
              variant="accent"
              onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
            >
              Book Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Templates Gallery */}
      <TemplatesGallery />

      {/* Additional CTA Section */}
      <section className="py-16 bg-gradient-to-b from-creed-dark-gray to-creed-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-creed-white mb-6">
              Need a Custom Automation Solution?
            </h2>
            <p className="text-xl text-creed-silver mb-8">
              Every business is unique. Let's discuss how we can build a custom automation system tailored specifically to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="accent"
                size="lg"
                onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
              >
                Schedule Free Consultation
              </Button>
              <Link to="/ai-library">
                <Button
                  variant="primary"
                  size="lg"
                >
                  Explore AI Tools
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TemplatesPage;