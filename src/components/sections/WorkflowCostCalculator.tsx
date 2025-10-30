import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';

interface CalculationResults {
  monthlyManualHours: number;
  timeSavedWithAutomation: number;
  estimatedAutomationCost: number;
  roiWithinThreeMonths: string;
}

const WorkflowCostCalculator: React.FC = () => {
  const [processDescription, setProcessDescription] = useState('');
  const [timePerTask, setTimePerTask] = useState('30min');
  const [frequencyPerWeek, setFrequencyPerWeek] = useState('6-10x');
  const [calculations, setCalculations] = useState<CalculationResults>({
    monthlyManualHours: 0,
    timeSavedWithAutomation: 0,
    estimatedAutomationCost: 0,
    roiWithinThreeMonths: ''
  });

  const timeOptions = [
    { value: '15min', label: '15 minutes' },
    { value: '30min', label: '30 minutes' },
    { value: '1hr', label: '1 hour' },
    { value: '2hr', label: '2 hours' },
    { value: '4hr', label: '4 hours' },
    { value: '6hr', label: '6 hours' },
    { value: '8hr', label: '8 hours' },
  ];

  const frequencyOptions = [
    { value: '1-5x', label: '1-5 times per week' },
    { value: '6-10x', label: '6-10 times per week' },
    { value: '11-20x', label: '11-20 times per week' },
    { value: '21-50x', label: '21-50 times per week' },
    { value: '50x+', label: '50+ times per week' },
  ];

  const calculateCosts = () => {
    // Convert time per task to hours
    const timePerTaskHours = {
      '15min': 0.25,
      '30min': 0.5,
      '1hr': 1,
      '2hr': 2,
      '4hr': 4,
      '6hr': 6,
      '8hr': 8
    }[timePerTask] || 0.5;

    // Convert frequency to average weekly count
    const frequencyMap = {
      '1-5x': 3,
      '6-10x': 8,
      '11-20x': 15,
      '21-50x': 35,
      '50x+': 60
    };
    const weeklyFrequency = frequencyMap[frequencyPerWeek] || 8;

    // Calculate monthly metrics
    const weeksPerMonth = 4.33;
    const monthlyManualHours = timePerTaskHours * weeklyFrequency * weeksPerMonth;
    
    // 70% average efficiency gain with automation
    const timeSavedWithAutomation = monthlyManualHours * 0.7;
    
    // $8/hour labor cost savings
    const estimatedAutomationCost = timeSavedWithAutomation * 8;
    
    // Calculate ROI - assuming $5000 initial automation cost
    const initialAutomationCost = 5000;
    const monthlySavings = estimatedAutomationCost;
    const monthsToROI = Math.ceil(initialAutomationCost / monthlySavings);
    
    const roiText = monthsToROI <= 3 ? 
      `${monthsToROI} months (Excellent ROI)` : 
      `${monthsToROI} months`;

    setCalculations({
      monthlyManualHours: Math.round(monthlyManualHours * 10) / 10,
      timeSavedWithAutomation: Math.round(timeSavedWithAutomation * 10) / 10,
      estimatedAutomationCost: Math.round(estimatedAutomationCost),
      roiWithinThreeMonths: roiText
    });
  };

  useEffect(() => {
    calculateCosts();
  }, [timePerTask, frequencyPerWeek]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Just trigger calculation update
    calculateCosts();
  };

  return (
    <section id="calculator" className="py-16 bg-gradient-to-b from-creed-black via-creed-dark-gray to-creed-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-56 h-56 border border-creed-gold/20 rounded-full animate-rotate"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 border border-creed-silver/20 rounded-full animate-rotate" style={{animationDirection: 'reverse', animationDuration: '35s'}}></div>
      </div>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-creed-white to-creed-silver bg-clip-text text-transparent mb-4">
              Workflow Cost Calculator
            </h2>
            <p className="text-xl text-creed-silver max-w-3xl mx-auto">
              Calculate the potential savings and ROI from automating your manual processes
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="bg-gradient-to-br from-creed-gray to-creed-dark-gray rounded-2xl shadow-2xl p-8 border border-creed-silver/20 hover:border-creed-gold/40 transition-all duration-500 animate-scale-in">
              <h3 className="text-2xl font-semibold bg-gradient-to-r from-creed-gold to-creed-goldLight bg-clip-text text-transparent mb-6">
                Describe Your Process
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-creed-silver mb-2">
                    Process Description
                  </label>
                  <textarea
                    value={processDescription}
                    onChange={(e) => setProcessDescription(e.target.value)}
                    placeholder="e.g., Manually updating customer records in CRM, sending follow-up emails to leads, generating weekly sales reports..."
                    className="w-full px-4 py-3 bg-creed-dark-gray/50 border border-creed-silver/30 rounded-lg focus:ring-2 focus:ring-creed-gold focus:border-creed-gold transition-colors resize-none text-creed-white placeholder-creed-silver/60"
                    rows={4}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-creed-silver mb-2">
                      Time per Task
                    </label>
                    <select
                      value={timePerTask}
                      onChange={(e) => setTimePerTask(e.target.value)}
                      className="w-full px-4 py-3 bg-creed-dark-gray/50 border border-creed-silver/30 rounded-lg focus:ring-2 focus:ring-creed-gold focus:border-creed-gold transition-colors text-creed-white"
                    >
                      {timeOptions.map((option) => (
                        <option key={option.value} value={option.value} className="bg-creed-dark-gray text-creed-white">
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-creed-silver mb-2">
                      Frequency per Week
                    </label>
                    <select
                      value={frequencyPerWeek}
                      onChange={(e) => setFrequencyPerWeek(e.target.value)}
                      className="w-full px-4 py-3 bg-creed-dark-gray/50 border border-creed-silver/30 rounded-lg focus:ring-2 focus:ring-creed-gold focus:border-creed-gold transition-colors text-creed-white"
                    >
                      {frequencyOptions.map((option) => (
                        <option key={option.value} value={option.value} className="bg-creed-dark-gray text-creed-white">
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full animate-pulse-glow"
                >
                  Calculate ROI
                </Button>
              </form>
            </div>

            {/* Results Display */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-creed-gray to-creed-dark-gray rounded-2xl shadow-2xl p-8 border border-creed-silver/20 hover:border-creed-gold/40 transition-all duration-500 animate-scale-in" style={{animationDelay: '0.3s'}}>
                <h3 className="text-2xl font-semibold bg-gradient-to-r from-creed-gold to-creed-goldLight bg-clip-text text-transparent mb-6">
                  Automation Impact
                </h3>
                
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-creed-gold to-creed-goldDark p-6 rounded-xl text-white animate-scale-in" style={{animationDelay: '0.5s'}}>
                    <div className="text-3xl font-bold mb-2 animate-pulse">
                      {calculations.monthlyManualHours}h
                    </div>
                    <div className="text-creed-goldLight">
                      Manual time spent per month
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-creed-silver to-creed-silverDark p-6 rounded-xl text-creed-black animate-scale-in" style={{animationDelay: '0.7s'}}>
                    <div className="text-3xl font-bold mb-2 animate-pulse">
                      {calculations.timeSavedWithAutomation}h
                    </div>
                    <div className="text-creed-black/80">
                      Time saved with automation
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-creed-gold to-creed-goldLight p-6 rounded-xl text-white animate-scale-in" style={{animationDelay: '0.9s'}}>
                    <div className="text-3xl font-bold mb-2 animate-pulse">
                      ${calculations.estimatedAutomationCost}
                    </div>
                    <div className="text-creed-goldLight">
                      Monthly savings
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-creed-gold via-creed-goldLight to-creed-gold p-6 rounded-xl text-white animate-scale-in shadow-lg shadow-creed-gold/20" style={{animationDelay: '1.1s'}}>
                    <div className="text-2xl font-bold mb-2 animate-glow">
                      ROI: {calculations.roiWithinThreeMonths}
                    </div>
                    <div className="text-creed-goldLight">
                      Payback period
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-creed-gold to-creed-goldDark rounded-2xl shadow-2xl p-6 text-white border border-creed-gold/30 animate-scale-in" style={{animationDelay: '1.3s'}}>
                <h4 className="text-xl font-semibold mb-4 animate-glow">
                  Ready to Automate?
                </h4>
                <p className="mb-4 text-creed-white">
                  Transform your manual processes and start saving time and money today.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => window.open('https://calendly.com/eliabg-new/30min', '_blank')}
                  className="w-full animate-breathing transform hover:scale-105 transition-all duration-300"
                >
                  Book Your Build
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowCostCalculator;