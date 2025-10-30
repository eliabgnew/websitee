import React, { useState } from 'react';
import Button from '../ui/Button';
import { generateIntelligentWorkflow, getPredefinedExamples, GeneratedWorkflow } from '../../utils/intelligentWorkflowGenerator';

const AITaskAgent: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedWorkflow, setGeneratedWorkflow] = useState<GeneratedWorkflow | null>(null);
  const [generationSource, setGenerationSource] = useState<string>('');

  const predefinedGoals = getPredefinedExamples().slice(0, 6);

  const generateWorkflow = async () => {
    if (!goal.trim()) return;

    setIsGenerating(true);
    setGenerationSource('');

    // Simulate processing time for realistic feel
    setTimeout(() => {
      const workflow = generateIntelligentWorkflow(goal);
      setGeneratedWorkflow(workflow);
      setIsGenerating(false);
      setGenerationSource(`Intelligent Analysis - ${workflow.industry} Industry (${workflow.confidence}% confidence)`);
    }, 1500);
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'high': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <section id="ai-agent" className="py-16 bg-[#1C1C1C] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 border border-yellow-400/20 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-white/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
      </div>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-5xl font-bold text-white mb-4">
              AI Task Agent
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Describe your goal and let our intelligent system generate a complete automation workflow with detailed implementation plans
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Input Section */}
            <div className="lg:col-span-2">
              <div className="bg-[#1C1C1C]/50 rounded-2xl shadow-2xl p-8 border border-yellow-500/20 hover:border-yellow-400/50 transition-all duration-500 animate-scale-in">
                <h3 className="text-2xl font-semibold text-yellow-400 mb-6">
                  What's Your Goal?
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Describe your automation goal
                    </label>
                    <textarea
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="e.g., Collect 50 real estate leads from property listings and auto-import them into our CRM system, or Automate customer support email responses to reduce response time by 70%"
                      className="w-full px-4 py-3 bg-[#1C1C1C]/70 border border-gray-600/50 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-colors resize-none text-white placeholder-gray-400"
                      rows={3}
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      Tip: Include specific platforms, volumes, and desired outcomes for better results
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400 mb-3">Or choose from these proven examples:</p>
                    <div className="grid gap-2">
                      {predefinedGoals.map((predefinedGoal, index) => (
                        <button
                          key={index}
                          onClick={() => setGoal(predefinedGoal)}
                          className="text-left p-3 bg-[#1C1C1C]/70 border border-gray-600/50 rounded-lg hover:border-yellow-400 hover:shadow-md transition-all duration-200 text-sm text-gray-300 hover:bg-yellow-400/10"
                        >
                          {predefinedGoal}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={generateWorkflow}
                    disabled={!goal.trim() || isGenerating}
                    variant="accent"
                    size="lg"
                    isLoading={isGenerating}
                    className="w-full animate-pulse-glow"
                  >
                    {isGenerating ? 'Analyzing Goal & Generating Workflow...' : 'Generate Workflow Plan'}
                  </Button>
                </div>
              </div>

              {/* Workflow Visualization */}
              {generatedWorkflow && (
                <div className="mt-8 bg-[#1C1C1C]/50 rounded-2xl shadow-xl p-8 border border-yellow-500/20">
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-semibold text-yellow-400">
                        {generatedWorkflow.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className="px-3 py-1 bg-yellow-500 text-black rounded-full text-sm">
                          Industry: {generatedWorkflow.industry}
                        </span>
                        <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm">
                          Confidence: {generatedWorkflow.confidence}%
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm mb-4">
                      <span className="px-3 py-1 bg-yellow-400 text-black rounded-full">
                        Estimated: {generatedWorkflow.estimatedTime}
                      </span>
                      <span className="px-3 py-1 bg-gray-600 text-white rounded-full">
                        Investment: ${generatedWorkflow.estimatedCost.toLocaleString()}
                      </span>
                    </div>
                    
                    {generationSource && (
                      <p className="text-sm text-gray-400 italic">
                        {generationSource}
                      </p>
                    )}
                  </div>

                  <div className="space-y-4">
                    {generatedWorkflow.steps.map((step, index) => (
                      <div key={step.id} className="relative flex items-start space-x-4 p-6 bg-[#1C1C1C]/70 rounded-xl hover:bg-[#1C1C1C]/90 hover:shadow-md transition-all duration-300 border border-transparent hover:border-yellow-400/20">
                        <div className="flex-shrink-0 w-12 h-12 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                          {index + 1}
                        </div>
                        
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-lg font-semibold text-yellow-400 flex items-center">
                              <span className="text-2xl mr-3">{step.icon}</span>
                              {step.title}
                            </h4>
                            <div className="flex items-center space-x-3">
                              <span className="text-sm font-medium text-gray-300 bg-gray-700 px-2 py-1 rounded">
                                {step.estimatedTime}
                              </span>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getComplexityColor(step.complexity)}`}>
                                {step.complexity} complexity
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-gray-300 leading-relaxed">
                            {step.description}
                          </p>
                        </div>

                        {/* Connection line to next step */}
                        {index < generatedWorkflow.steps.length - 1 && (
                          <div className="absolute left-10 top-20 w-0.5 h-8 bg-gradient-to-b from-yellow-400 to-yellow-400/30 opacity-40" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl text-black">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-semibold mb-2">
                          Ready to Build This Automation?
                        </h4>
                        <p className="opacity-90 mb-2">
                          Our expert automation consultants can implement this workflow in {generatedWorkflow.estimatedTime}
                        </p>
                        <p className="text-sm opacity-75">
                          Based on intelligent analysis of {generatedWorkflow.industry} industry best practices
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold mb-2">
                          ${generatedWorkflow.estimatedCost.toLocaleString()}
                        </div>
                        <div className="text-sm opacity-75">Total Investment</div>
                        <Button
                          variant="primary"
                          size="lg"
                          className="mt-4 shadow-lg bg-black text-white hover:bg-gray-800"
                          onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                        >
                          Schedule Consultation
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-yellow-500 rounded-2xl shadow-xl p-6 text-black">
                <h4 className="text-xl font-semibold mb-4">
                  Intelligent Analysis Engine
                </h4>
                <div className="space-y-4 text-sm opacity-90">
                  <div className="flex items-start space-x-3">
                    <span className="text-black font-bold">1.</span>
                    <span>Pattern matching across industry knowledge base</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-black font-bold">2.</span>
                    <span>Complexity assessment based on goal scope</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-black font-bold">3.</span>
                    <span>Time and cost estimation algorithms</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-black font-bold">4.</span>
                    <span>Industry-specific workflow optimization</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-black font-bold">5.</span>
                    <span>Professional implementation planning</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-700 rounded-2xl shadow-xl p-6 text-white">
                <h4 className="text-xl font-semibold mb-4">
                  Supported Workflow Types
                </h4>
                <div className="space-y-3 text-sm opacity-90">
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Lead Generation & Sales</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Customer Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400">✓</span>
                    <span>E-commerce & Inventory</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Data Integration</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Content Marketing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Finance & Accounting</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#1C1C1C]/70 border-2 border-yellow-400 rounded-2xl shadow-xl p-6">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">
                  Why Our AI Agent Works
                </h4>
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="flex items-start space-x-2">
                    <span className="text-yellow-400 font-bold">•</span>
                    <span>Real-world automation patterns from 500+ implementations</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-yellow-400 font-bold">•</span>
                    <span>Industry-specific best practices and optimization</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-yellow-400 font-bold">•</span>
                    <span>Accurate time and cost estimation based on complexity</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-yellow-400 font-bold">•</span>
                    <span>Professional workflow architecture design</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AITaskAgent;