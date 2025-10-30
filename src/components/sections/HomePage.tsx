import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MouseGlowTracker from '../animations/MouseGlowTracker';
import Button from '../ui/Button';
import WorkflowCostCalculator from './WorkflowCostCalculator';
import AITaskAgent from './AITaskAgent';
import TemplatesGallery from './TemplatesGallery';
import { Calendar, Star } from 'lucide-react';

const HomePage: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    // Update SEO metadata for homepage
    document.title = 'Automation You Can Watch Before You Pay | Creed Automations';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 
      'See your automation work before you pay. 48-72h deployment, 100% transparent pricing, $100/hr logged hours only. Schedule your free live demo today.');
    document.querySelector('meta[name="keywords"]')?.setAttribute('content', 
      'automation transparent pricing, watch automation demo, business automation, Creed Automations, live automation demo');
    
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: "Workflow Automation",
      description: "Streamline repetitive tasks and processes with custom automation solutions",
      icon: "⚙️",
    },
    {
      title: "AI Integration",
      description: "Integrate intelligent AI systems to enhance your business operations",
      icon: "🤖",
    },
    {
      title: "Data Synchronization",
      description: "Keep your data consistent across all platforms and systems",
      icon: "🔄",
    },
    {
      title: "Process Optimization",
      description: "Analyze and optimize your existing workflows for maximum efficiency",
      icon: "📊",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "TechFlow Solutions",
      content: "Creed Automations transformed our customer service process. We now handle 3x more inquiries with the same team size.",
      rating: 5,
    },
    {
      name: "Michael Rodriguez",
      company: "Real Estate Plus",
      content: "The lead generation automation has been incredible. We've seen a 40% increase in qualified leads since implementation.",
      rating: 5,
    },
    {
      name: "Emily Johnson",
      company: "Growth Marketing Co",
      content: "Their CRM synchronization saved us 20+ hours per week. The ROI was clear within the first month.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-[#1C1C1C] overflow-x-hidden">
      <MouseGlowTracker />
      
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrollY > 50 ? 'bg-[#1C1C1C]/95 backdrop-blur-md shadow-lg border-b border-yellow-500/20' : 'bg-[#1C1C1C]'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center">
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-xl font-bold text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105"
              >
                CREED
              </button>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => {
                  const element = document.getElementById('services');
                  if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105"
              >
                Services
              </button>
              <button 
                onClick={() => {
                  const element = document.getElementById('templates-section');
                  if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105"
              >
                Templates
              </button>
              <Link to="/ai-library" className="text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105">AI Library</Link>
              <button 
                onClick={() => {
                  const element = document.getElementById('calculator');
                  if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105"
              >
                Calculator
              </button>
              <button 
                onClick={() => {
                  const element = document.getElementById('ai-agent');
                  if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105"
              >
                AI Agent
              </button>
              <button 
                onClick={() => {
                  const element = document.getElementById('testimonials');
                  if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105"
              >
                Testimonials
              </button>
            </div>

            <Button
              variant="accent"
              onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold flex items-center gap-2 shadow-lg shadow-yellow-500/50 transition-all duration-300 hover:shadow-yellow-400/70 hover:shadow-xl hover:scale-105"
            >
              <Calendar className="w-4 h-4" />
              Schedule Demo
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1C1C1C] relative overflow-hidden min-h-screen flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500/10 rounded-full animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-white/5 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-yellow-400/10 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className={`transition-all duration-1000 animate-stagger-fade ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              
              {/* Information Badges */}
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium border border-yellow-500/40 shadow-lg shadow-yellow-500/20">
                  48-72h Deployment
                </div>
                <div className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium border border-yellow-500/40 shadow-lg shadow-yellow-500/20">
                  100% Transparent
                </div>
                <div className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium border border-yellow-500/40 shadow-lg shadow-yellow-500/20">
                  $100/hr - Logged Hours Only
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 animate-slide-up text-white leading-tight">
                Automation You Can{' '}
                <span className="text-yellow-400">Watch</span>{' '}
                <span className="text-yellow-400">Before</span> You Pay
              </h1>
              
              {/* Supporting Tagline */}
              <div className="mb-8">
                <p className="text-xl text-gray-300 mb-2">
                  Automation. <span className="text-yellow-400">Transparent</span>. Proven.
                </p>
                <div className="w-20 h-1 bg-yellow-500 mx-auto shadow-lg shadow-yellow-500/50"></div>
              </div>

              {/* Primary CTA */}
              <div className="mb-8">
                <button
                  onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg text-lg font-semibold flex items-center gap-3 mx-auto transform hover:scale-105 transition-all duration-300 shadow-lg shadow-yellow-500/50 hover:shadow-yellow-400/70 hover:shadow-xl"
                >
                  <Calendar className="w-5 h-5" />
                  Schedule Your Live <span className="text-black">Demo</span> →
                </button>
              </div>

              {/* Secondary Info */}
              <div className="flex flex-wrap justify-center gap-6 text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">Free</span> 2-hour live demo
                </div>
                <div className="flex items-center gap-2">
                  <span>•</span> No obligation
                </div>
                <div className="flex items-center gap-2">
                  <span>•</span> Watch it being built
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Trust Section with Scrolling Animation */}
      <section className="py-8 bg-[#1C1C1C] relative overflow-hidden border-y border-yellow-500/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <p className="text-gray-400 font-medium opacity-70">Trusted by forward-thinking teams</p>
          </div>
          <div className="relative">
            <div className="flex animate-scroll-horizontal whitespace-nowrap">
              {/* First set of logos */}
              <div className="flex space-x-12 px-8">
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">TechFlow</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">RealEstate Plus</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">Growth Marketing</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">DataSync Pro</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">AutoScale Inc</div>
                </div>
              </div>
              {/* Duplicate set for seamless scroll */}
              <div className="flex space-x-12 px-8">
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">TechFlow</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">RealEstate Plus</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">Growth Marketing</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">DataSync Pro</div>
                </div>
                <div className="bg-[#1C1C1C]/50 p-4 rounded-lg border border-yellow-500/20 shadow-lg shadow-yellow-500/10">
                  <div className="text-yellow-400 font-semibold opacity-60">AutoScale Inc</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-[#1C1C1C] relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-40 h-40 border border-yellow-500/20 rounded-full animate-rotate"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 border border-white/10 rounded-full animate-rotate" style={{animationDirection: 'reverse', animationDuration: '30s'}}></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-5xl font-bold text-white mb-4">
                Our Automation Services
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                We specialize in creating custom automation solutions that fit your unique business needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-[#1C1C1C]/50 rounded-xl p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:border-2 hover:border-yellow-400 border border-yellow-500/20 transform hover:scale-105 animate-scale-in"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="text-4xl mb-4 animate-float">{service.icon}</div>
                  <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-300">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                variant="accent"
                size="lg"
                onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold shadow-lg shadow-yellow-500/50 transition-all duration-300 hover:shadow-yellow-400/70 hover:shadow-xl hover:scale-105"
              >
                Discuss Your Project
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI-Powered Marketing and Content Creation Tools Section */}
      <section className="py-16 bg-[#1C1C1C] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-48 h-48 border border-yellow-500/20 rounded-full animate-float"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 border border-white/10 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-5xl font-bold text-white mb-4">
                AI-Powered Marketing and Content Creation Tools
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                AI-driven online tools are booming in 2025, giving marketers and content creators smart generators for everything from social posts to outreach emails. These platforms use machine learning and large-language models to automate creative tasks at scale.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* All-in-One Social Media Content Generator */}
              <div className="bg-[#1C1C1C]/50 rounded-xl p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:border-2 hover:border-yellow-400 border border-yellow-500/20 transform hover:scale-105 animate-scale-in">
                <div className="text-4xl mb-4 animate-float">📱</div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                  All-in-One Social Media Content Generator & Scheduler
                </h3>
                <p className="text-gray-300 mb-4">
                  Marketing teams can produce consistent, cross-platform content quickly with AI tools that offer single dashboards generating multiple posts at once. For example, Narrato's AI suite can take a blog or topic and output captions, hashtags, and images optimized for LinkedIn, Instagram, Twitter, etc.
                </p>
                <div className="text-sm text-yellow-300">Popular tools: Narrato, SocialBee</div>
              </div>

              {/* Viral Hook Generator */}
              <div className="bg-[#1C1C1C]/50 rounded-xl p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:border-2 hover:border-yellow-400 border border-yellow-500/20 transform hover:scale-105 animate-scale-in" style={{animationDelay: '0.2s'}}>
                <div className="text-4xl mb-4 animate-float" style={{animationDelay: '1s'}}>🎣</div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                  Viral Hook Idea Generator for Short Videos
                </h3>
                <p className="text-gray-300 mb-4">
                  A great hook in the first 3 seconds is vital for TikToks, Reels, and Shorts. AI "hook generators" address creator's block by suggesting engaging opening lines. For instance, Hire Mia's TikTok Hook Generator crafts intros that "captivate viewers within the first few seconds".
                </p>
                <div className="text-sm text-yellow-300">Popular tools: Hire Mia, CoSchedule</div>
              </div>

              {/* AI Cold Outreach */}
              <div className="bg-[#1C1C1C]/50 rounded-xl p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:border-2 hover:border-yellow-400 border border-yellow-500/20 transform hover:scale-105 animate-scale-in" style={{animationDelay: '0.4s'}}>
                <div className="text-4xl mb-4 animate-float" style={{animationDelay: '2s'}}>📧</div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                  AI Cold Outreach Personalizer
                </h3>
                <p className="text-gray-300 mb-4">
                  Sales reps and freelancers can personalize outreach at scale. Tools connect to LinkedIn or accept a list of names/companies, then crawl each prospect's profile to craft unique opening lines. SmartWriter's AI "scans your prospects' recent online activity".
                </p>
                <div className="text-sm text-yellow-300">Popular tools: SmartWriter, SalesRobot</div>
              </div>

              {/* ELI5 Summarizer */}
              <div className="bg-[#1C1C1C]/50 rounded-xl p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:border-2 hover:border-yellow-400 border border-yellow-500/20 transform hover:scale-105 animate-scale-in" style={{animationDelay: '0.6s'}}>
                <div className="text-4xl mb-4 animate-float" style={{animationDelay: '3s'}}>📚</div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                  "Explain Like I'm 5" Summarizer Tool
                </h3>
                <p className="text-gray-300 mb-4">
                  Professionals need key takeaways from dense articles without reading the whole thing. AI summarizer tools generate brief summaries, bullet-point lists, and even child-friendly explainers. QuillBot's Summarizer "condenses articles down to the key points instantly".
                </p>
                <div className="text-sm text-yellow-300">Popular tools: QuillBot, HyperWrite</div>
              </div>

              {/* About Us Generator */}
              <div className="bg-[#1C1C1C]/50 rounded-xl p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:border-2 hover:border-yellow-400 border border-yellow-500/20 transform hover:scale-105 animate-scale-in" style={{animationDelay: '0.8s'}}>
                <div className="text-4xl mb-4 animate-float" style={{animationDelay: '4s'}}>🏢</div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                  AI "About Us" Page & Bio Generator
                </h3>
                <p className="text-gray-300 mb-4">
                  Writing an engaging company or personal bio is hard for entrepreneurs. AI generators take a few inputs (company name, industry, mission) and produce polished About Us copy. Copy.ai's generator "simplifies the creation of compelling company descriptions".
                </p>
                <div className="text-sm text-yellow-300">Popular tools: Copy.ai, Mailmodo</div>
              </div>

              {/* Hashtag Generator */}
              <div className="bg-[#1C1C1C]/50 rounded-xl p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:border-2 hover:border-yellow-400 border border-yellow-500/20 transform hover:scale-105 animate-scale-in" style={{animationDelay: '1s'}}>
                <div className="text-4xl mb-4 animate-float" style={{animationDelay: '5s'}}>#️⃣</div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                  Smart Hashtag & Keyword Suggestion Generator
                </h3>
                <p className="text-gray-300 mb-4">
                  Finding the right hashtags is key to social visibility. AI generators analyze your content topic and suggest optimal tags. Hootsuite's free AI Hashtag Generator uses ChatGPT to "drum up a quick list of hashtags that are hyper-relevant to your post".
                </p>
                <div className="text-sm text-yellow-300">Popular tools: Hootsuite, Ahrefs, Planable</div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button
                variant="accent"
                size="lg"
                onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold shadow-lg shadow-yellow-500/50 transition-all duration-300 hover:shadow-yellow-400/70 hover:shadow-xl hover:scale-105"
              >
                Explore AI Marketing Solutions
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Gallery */}
      <TemplatesGallery />

      {/* Workflow Cost Calculator */}
      <WorkflowCostCalculator />

      {/* AI Task Agent */}
      <AITaskAgent />

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-[#1C1C1C] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-48 h-48 border border-yellow-500/20 rounded-full animate-float"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 border border-white/10 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-5xl font-bold text-white mb-4">
                What Our Clients Say
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Real results from businesses that trust Creed Automations
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-[#1C1C1C]/50 rounded-xl shadow-lg p-6 border border-yellow-500/20 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 transform hover:scale-105 animate-scale-in"
                  style={{animationDelay: `${index * 0.3}s`}}
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-300 mb-6 italic text-lg">
                    "{testimonial.content}"
                  </p>
                  
                  <div>
                    <div className="font-semibold text-yellow-400 text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-400">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#1C1C1C] relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-1/4 w-64 h-64 bg-yellow-500/5 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-1/4 w-48 h-48 bg-white/5 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-10 w-32 h-32 bg-yellow-400/5 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl lg:text-6xl font-bold mb-6 animate-slide-up text-white">
              Ready to Transform
              <br />
              <span className="text-yellow-400">Your Business?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up" style={{animationDelay: '0.3s'}}>
              Join hundreds of businesses that have already automated their workflows and achieved remarkable results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{animationDelay: '0.6s'}}>
              <Button
                variant="accent"
                size="lg"
                onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-yellow-500/50 hover:shadow-yellow-400/70 hover:shadow-xl"
              >
                <Calendar className="w-5 h-5" />
                Schedule Free Consultation
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  const element = document.getElementById('calculator');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transform hover:scale-105 transition-all duration-300 border border-white/20 hover:shadow-white/30 hover:shadow-xl"
              >
                Try Cost Calculator
              </Button>
            </div>

            <div className="mt-12 text-lg animate-slide-up" style={{animationDelay: '0.9s'}}>
              <span className="text-gray-300">Questions? Email us at</span>{' '}
              <a 
                href="mailto:contact@creedautomations.online"
                className="text-yellow-400 hover:text-yellow-300 transition-all duration-300 hover:underline font-semibold"
              >
                contact@creedautomations.online
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C1C1C] py-16 relative overflow-hidden border-t border-yellow-500/20">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 right-10 w-24 h-24 border border-yellow-500/30 rounded-full animate-rotate"></div>
          <div className="absolute bottom-10 left-10 w-16 h-16 border border-white/20 rounded-full animate-rotate" style={{animationDirection: 'reverse', animationDuration: '40s'}}></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="animate-slide-up">
                <div className="mb-6">
                  <button 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-xl font-bold text-white hover:text-yellow-400 transition-all duration-300 hover:scale-105"
                  >
                    CREED<span className="text-xl font-bold text-yellow-400">.</span>
                  </button>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Transforming businesses through intelligent automation solutions that drive growth and efficiency.
                </p>
              </div>
              
              <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
                <h4 className="font-semibold text-yellow-400 mb-4 text-lg">Services</h4>
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="hover:text-yellow-300 transition-colors cursor-pointer">Workflow Automation</div>
                  <div className="hover:text-yellow-300 transition-colors cursor-pointer">AI Integration</div>
                  <div className="hover:text-yellow-300 transition-colors cursor-pointer">Data Synchronization</div>
                  <div className="hover:text-yellow-300 transition-colors cursor-pointer">Process Optimization</div>
                </div>
              </div>
              
              <div className="animate-slide-up" style={{animationDelay: '0.4s'}}>
                <h4 className="font-semibold text-yellow-400 mb-4 text-lg">Contact</h4>
                <div className="space-y-3 text-sm text-gray-300">
                  <a href="https://calendly.com/eliabg-new/30min" className="block hover:text-yellow-300 transition-colors">
                    📅 Book Consultation
                  </a>
                  <a href="mailto:contact@creedautomations.online" className="block hover:text-yellow-300 transition-colors">
                    ✉️ contact@creedautomations.online
                  </a>
                </div>
              </div>
              
              <div className="animate-slide-up" style={{animationDelay: '0.6s'}}>
                <h4 className="font-semibold text-yellow-400 mb-4 text-lg">Quick Links</h4>
                <div className="space-y-3 text-sm text-gray-300">
                  <Link to="/ai-library" className="block hover:text-yellow-300 transition-colors">🤖 AI Library</Link>
                  <a href="#calculator" className="block hover:text-yellow-300 transition-colors">📊 Cost Calculator</a>
                  <a href="#ai-agent" className="block hover:text-yellow-300 transition-colors">🤖 AI Agent</a>
                  <a href="#testimonials" className="block hover:text-yellow-300 transition-colors">⭐ Testimonials</a>
                </div>
              </div>
            </div>
            
            <div className="border-t border-yellow-500/20 mt-12 pt-8 text-center">
              <div className="text-sm text-gray-400 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
                © 2025 Creed Automations. All rights reserved. | Transforming businesses through intelligent automation.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;