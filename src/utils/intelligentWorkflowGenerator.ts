interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  estimatedTime: string;
  complexity: 'low' | 'medium' | 'high';
}

interface GeneratedWorkflow {
  title: string;
  steps: WorkflowStep[];
  estimatedCost: number;
  estimatedTime: string;
  confidence: number;
  industry: string;
}

// Enhanced keyword patterns for intelligent workflow generation
const PATTERNS = {
  // Lead Generation & Sales
  leadGeneration: {
    keywords: ['lead', 'leads', 'prospect', 'prospects', 'contact', 'contacts', 'outreach', 'crm', 'sales', 'marketing'],
    workflows: [
      {
        title: "Automated Lead Generation & CRM Pipeline",
        steps: [
          {
            id: "trigger",
            title: "Source Monitor",
            description: "Continuously monitor specified sources (LinkedIn, websites, directories) for potential leads",
            icon: "🔍",
            estimatedTime: "5 min setup",
            complexity: "low" as const
          },
          {
            id: "extract",
            title: "Data Collection",
            description: "Extract contact information, company details, and engagement data from sources",
            icon: "📊",
            estimatedTime: "12 min",
            complexity: "medium" as const
          },
          {
            id: "qualify",
            title: "Lead Scoring",
            description: "Score leads based on criteria (budget, authority, need, timeline) using AI analysis",
            icon: "🎯",
            estimatedTime: "8 min",
            complexity: "medium" as const
          },
          {
            id: "enrich",
            title: "Data Enrichment",
            description: "Enrich lead profiles with social media, company insights, and purchase intent data",
            icon: "✨",
            estimatedTime: "10 min",
            complexity: "medium" as const
          },
          {
            id: "route",
            title: "CRM Integration",
            description: "Automatically assign and route qualified leads to appropriate sales representatives",
            icon: "🔄",
            estimatedTime: "5 min",
            complexity: "low" as const
          },
          {
            id: "engage",
            title: "Initial Outreach",
            description: "Send personalized initial outreach messages based on lead profile and interests",
            icon: "🚀",
            estimatedTime: "15 min",
            complexity: "high" as const
          }
        ],
        baseCost: 2500,
        baseTime: "55 minutes"
      }
    ]
  },

  // Customer Support & Communication
  customerSupport: {
    keywords: ['support', 'ticket', 'help', 'customer service', 'response', 'chat', 'email', 'inquiry'],
    workflows: [
      {
        title: "Intelligent Customer Support Response System",
        steps: [
          {
            id: "monitor",
            title: "Multi-Channel Monitor",
            description: "Monitor email, chat, helpdesk, and social media for incoming customer inquiries",
            icon: "👀",
            estimatedTime: "8 min setup",
            complexity: "medium" as const
          },
          {
            id: "categorize",
            title: "Issue Classification",
            description: "Automatically categorize issues by type, urgency, and department using AI",
            icon: "📂",
            estimatedTime: "5 min",
            complexity: "high" as const
          },
          {
            id: "search",
            title: "Knowledge Base Search",
            description: "Search internal knowledge base and documentation for relevant solutions",
            icon: "📚",
            estimatedTime: "3 min",
            complexity: "medium" as const
          },
          {
            id: "generate",
            title: "Response Generation",
            description: "Generate personalized responses using templates and AI with human review gate",
            icon: "✍️",
            estimatedTime: "7 min",
            complexity: "high" as const
          },
          {
            id: "route",
            title: "Smart Routing",
            description: "Route complex issues to appropriate specialists with context and history",
            icon: "🎯",
            estimatedTime: "5 min",
            complexity: "medium" as const
          },
          {
            id: "follow",
            title: "Response & Follow-up",
            description: "Send approved responses and schedule follow-up reminders for unresolved issues",
            icon: "📤",
            estimatedTime: "7 min",
            complexity: "low" as const
          }
        ],
        baseCost: 3200,
        baseTime: "70 minutes"
      }
    ]
  },

  // E-commerce & Inventory
  ecommerce: {
    keywords: ['inventory', 'product', 'order', 'cart', 'shop', 'store', 'ecommerce', 'fulfillment'],
    workflows: [
      {
        title: "E-commerce Inventory & Order Management System",
        steps: [
          {
            id: "sync",
            title: "Inventory Synchronization",
            description: "Sync inventory levels across all sales channels (website, marketplaces, POS)",
            icon: "🔄",
            estimatedTime: "10 min setup",
            complexity: "medium" as const
          },
          {
            id: "alerts",
            title: "Stock Level Monitoring",
            description: "Monitor inventory thresholds and send alerts for low stock situations",
            icon: "⚠️",
            estimatedTime: "5 min",
            complexity: "low" as const
          },
          {
            id: "order",
            title: "Order Processing",
            description: "Automatically process orders, check inventory, and trigger fulfillment",
            icon: "📦",
            estimatedTime: "8 min",
            complexity: "medium" as const
          },
          {
            id: "notify",
            title: "Customer Notifications",
            description: "Send order confirmations, shipping updates, and delivery notifications",
            icon: "📱",
            estimatedTime: "10 min",
            complexity: "medium" as const
          },
          {
            id: "reports",
            title: "Sales Analytics",
            description: "Generate daily/weekly sales reports and inventory movement analysis",
            icon: "📈",
            estimatedTime: "12 min",
            complexity: "medium" as const
          },
          {
            id: "replenish",
            title: "Automatic Reordering",
            description: "Trigger automatic purchase orders when inventory drops below reorder points",
            icon: "🛒",
            estimatedTime: "10 min",
            complexity: "high" as const
          }
        ],
        baseCost: 4200,
        baseTime: "85 minutes"
      }
    ]
  },

  // Data Integration & Sync
  dataIntegration: {
    keywords: ['sync', 'integration', 'database', 'crm', 'api', 'connect', 'import', 'export', 'transfer'],
    workflows: [
      {
        title: "Multi-Platform Data Synchronization System",
        steps: [
          {
            id: "discover",
            title: "Data Source Discovery",
            description: "Discover and map all data sources and their schemas across platforms",
            icon: "🗺️",
            estimatedTime: "15 min setup",
            complexity: "high" as const
          },
          {
            id: "transform",
            title: "Data Mapping & Transformation",
            description: "Create data transformation rules to map between different formats and schemas",
            icon: "🔄",
            estimatedTime: "25 min",
            complexity: "high" as const
          },
          {
            id: "validate",
            title: "Data Validation",
            description: "Implement validation rules to ensure data quality and consistency",
            icon: "✅",
            estimatedTime: "15 min",
            complexity: "medium" as const
          },
          {
            id: "sync",
            title: "Real-time Sync",
            description: "Set up real-time or scheduled data synchronization with conflict resolution",
            icon: "⚡",
            estimatedTime: "20 min",
            complexity: "high" as const
          },
          {
            id: "monitor",
            title: "Sync Monitoring",
            description: "Monitor synchronization status and handle errors or failed syncs",
            icon: "📊",
            estimatedTime: "10 min",
            complexity: "medium" as const
          },
          {
            id: "backup",
            title: "Backup & Recovery",
            description: "Implement backup strategies and disaster recovery for critical data",
            icon: "🛡️",
            estimatedTime: "15 min",
            complexity: "medium" as const
          }
        ],
        baseCost: 3800,
        baseTime: "90 minutes"
      }
    ]
  },

  // Content Creation & Marketing
  contentMarketing: {
    keywords: ['content', 'marketing', 'social media', 'blog', 'post', 'campaign', 'seo', 'analytics'],
    workflows: [
      {
        title: "Automated Content Creation & Marketing System",
        steps: [
          {
            id: "research",
            title: "Content Research",
            description: "Research trending topics, keywords, and competitor content for planning",
            icon: "🔍",
            estimatedTime: "20 min",
            complexity: "medium" as const
          },
          {
            id: "plan",
            title: "Content Calendar",
            description: "Create and manage content calendar with optimal posting schedules",
            icon: "📅",
            estimatedTime: "15 min",
            complexity: "low" as const
          },
          {
            id: "create",
            title: "Content Generation",
            description: "Generate content using AI assistance with brand voice and tone guidelines",
            icon: "✍️",
            estimatedTime: "30 min",
            complexity: "high" as const
          },
          {
            id: "optimize",
            title: "SEO Optimization",
            description: "Optimize content for search engines with keywords and meta descriptions",
            icon: "🎯",
            estimatedTime: "10 min",
            complexity: "medium" as const
          },
          {
            id: "publish",
            title: "Multi-Platform Publishing",
            description: "Publish content across websites, social media, and marketing platforms",
            icon: "🚀",
            estimatedTime: "15 min",
            complexity: "medium" as const
          },
          {
            id: "analyze",
            title: "Performance Analytics",
            description: "Track performance metrics and generate engagement reports",
            icon: "📈",
            estimatedTime: "10 min",
            complexity: "low" as const
          }
        ],
        baseCost: 2800,
        baseTime: "70 minutes"
      }
    ]
  },

  // Finance & Accounting
  financeAccounting: {
    keywords: ['invoice', 'billing', 'payment', 'expense', 'accounting', 'finance', 'receipt', 'tax'],
    workflows: [
      {
        title: "Automated Financial Management System",
        steps: [
          {
            id: "collect",
            title: "Invoice Collection",
            description: "Automatically collect and organize invoices from multiple sources",
            icon: "📄",
            estimatedTime: "8 min setup",
            complexity: "medium" as const
          },
          {
            id: "validate",
            title: "Expense Validation",
            description: "Validate expenses against policies and categorize by department/project",
            icon: "✅",
            estimatedTime: "12 min",
            complexity: "medium" as const
          },
          {
            id: "approve",
            title: "Approval Workflow",
            description: "Route expenses and invoices through appropriate approval chains",
            icon: "👍",
            estimatedTime: "10 min",
            complexity: "medium" as const
          },
          {
            id: "process",
            title: "Payment Processing",
            description: "Process approved payments and update accounting systems automatically",
            icon: "💳",
            estimatedTime: "15 min",
            complexity: "high" as const
          },
          {
            id: "reconcile",
            title: "Bank Reconciliation",
            description: "Automatically reconcile bank statements with internal records",
            icon: "🔄",
            estimatedTime: "20 min",
            complexity: "high" as const
          },
          {
            id: "report",
            title: "Financial Reporting",
            description: "Generate financial reports, budget tracking, and tax preparation documents",
            icon: "📊",
            estimatedTime: "15 min",
            complexity: "medium" as const
          }
        ],
        baseCost: 3500,
        baseTime: "75 minutes"
      }
    ]
  }
};

const GENERIC_WORKFLOW: GeneratedWorkflow = {
  title: "Custom Business Process Automation",
  steps: [
    {
      id: "trigger",
      title: "Process Trigger",
      description: "Set up intelligent triggers to initiate automation based on specified business conditions",
      icon: "⚡",
      estimatedTime: "5 min setup",
      complexity: "low"
    },
    {
      id: "collect",
      title: "Data Collection",
      description: "Gather required information from specified sources and systems",
      icon: "📊",
      estimatedTime: "10 min",
      complexity: "medium"
    },
    {
      id: "process",
      title: "Data Processing",
      description: "Process and transform data according to defined business rules and logic",
      icon: "⚙️",
      estimatedTime: "15 min",
      complexity: "medium"
    },
    {
      id: "execute",
      title: "Action Execution",
      description: "Perform required actions and updates across target systems and platforms",
      icon: "🎯",
      estimatedTime: "10 min",
      complexity: "medium"
    },
    {
      id: "notify",
      title: "Result Notification",
      description: "Notify stakeholders of completion status and provide detailed reports",
      icon: "📢",
      estimatedTime: "5 min",
      complexity: "low"
    }
  ],
  estimatedCost: 1500,
  estimatedTime: "45 minutes",
  confidence: 70,
  industry: "General Business"
};

export function generateIntelligentWorkflow(goal: string): GeneratedWorkflow {
  const goalLower = goal.toLowerCase();
  
  // Score each category based on keyword matches
  const categoryScores = Object.entries(PATTERNS).map(([category, config]) => {
    const matches = config.keywords.filter(keyword => goalLower.includes(keyword)).length;
    return { category, matches, config };
  }).sort((a, b) => b.matches - a.matches);
  
  // If we have matches, use the highest scoring category
  if (categoryScores[0].matches > 0) {
    const { config, category } = categoryScores[0];
    const workflow = config.workflows[0]; // Use first workflow for now, can expand with more variety
    
    // Add some variation based on goal specifics
    const complexityAdjustment = goalLower.includes('complex') || goalLower.includes('advanced') ? 'high' : 
                                goalLower.includes('simple') || goalLower.includes('basic') ? 'low' : 'medium';
    
    // Adjust cost based on complexity indicators
    let costMultiplier = 1;
    if (goalLower.includes('real-time') || goalLower.includes('live')) costMultiplier += 0.3;
    if (goalLower.includes('multiple') || goalLower.includes('various')) costMultiplier += 0.2;
    if (goalLower.includes('enterprise') || goalLower.includes('large')) costMultiplier += 0.4;
    
    const adjustedCost = Math.round(workflow.baseCost * costMultiplier);
    
    // Calculate time based on complexity
    const baseMinutes = parseInt(workflow.baseTime.split(' ')[0]);
    const adjustedMinutes = complexityAdjustment === 'high' ? Math.round(baseMinutes * 1.3) :
                           complexityAdjustment === 'low' ? Math.round(baseMinutes * 0.8) : baseMinutes;
    
    return {
      title: workflow.title,
      steps: workflow.steps,
      estimatedCost: adjustedCost,
      estimatedTime: `${adjustedMinutes} minutes`,
      confidence: 85 + (categoryScores[0].matches * 3), // Higher confidence for more matches
      industry: getIndustryName(category)
    };
  }
  
  // No matches found, return generic workflow with lower confidence
  return {
    ...GENERIC_WORKFLOW,
    confidence: Math.min(70, 60 + (goal.split(' ').length * 2))
  };
}

function getIndustryName(category: string): string {
  const industryMap: { [key: string]: string } = {
    leadGeneration: 'Sales & Marketing',
    customerSupport: 'Customer Service',
    ecommerce: 'E-commerce',
    dataIntegration: 'Data & IT',
    contentMarketing: 'Marketing & Content',
    financeAccounting: 'Finance & Accounting'
  };
  return industryMap[category] || 'General Business';
}

export function getPredefinedExamples(): string[] {
  return [
    "Collect 100 qualified leads from LinkedIn and import them into our CRM",
    "Automate customer support ticket routing and initial response generation",
    "Sync inventory levels across Shopify, Amazon, and our warehouse management system",
    "Create and publish social media content with SEO optimization",
    "Process and approve expense reports with budget validation",
    "Generate automated sales reports from multiple data sources",
    "Import customer data from Excel and deduplicate in our CRM",
    "Set up automated invoice processing and payment reminders",
    "Monitor competitor pricing and adjust our pricing strategy",
    "Automate email marketing campaigns based on customer behavior",
    "Generate quarterly financial reports with variance analysis",
    "Set up customer onboarding workflows with automated task assignments"
  ];
}

export type { GeneratedWorkflow, WorkflowStep };