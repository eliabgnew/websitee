export interface Template {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  features: string[];
  estimatedTime: string;
  complexity: string;
  targetAudience: string;
  steps: string[];
  nodes: string[];
}

export const templates: Template[] = [
  // Existing Marketing Templates
  {
    id: 'ai-hyper-personalization-engine',
    title: 'AI Hyper-Personalization Engine',
    description: 'Dynamic content generation with customer behavior analysis and multi-channel campaign orchestration for personalized offers, dynamic websites, and ad copy.',
    icon: '🎯',
    category: 'Marketing',
    features: [
      'Dynamic content generation',
      'Customer behavior analysis', 
      'Multi-channel campaign orchestration (email, ads, web)',
      'Real-time personalization',
      'A/B testing integration',
      'Performance analytics'
    ],
    estimatedTime: '7-10 days',
    complexity: 'High',
    targetAudience: 'E-commerce, retail for personalized offers, dynamic websites, and ad copy',
    steps: [
      'Customer data collection and segmentation setup',
      'AI behavior analysis model integration',
      'Dynamic content generation pipeline creation',
      'Multi-channel orchestration setup (email, ads, web)',
      'Personalization rules engine configuration',
      'A/B testing framework implementation',
      'Performance monitoring and optimization',
      'User feedback loop integration'
    ],
    nodes: [
      'Data Collection Node',
      'Customer Segmentation Node', 
      'Behavior Analysis Node',
      'Content Generation Node',
      'Personalization Engine Node',
      'Campaign Orchestration Node',
      'A/B Testing Node',
      'Analytics Dashboard Node'
    ]
  },
  {
    id: 'ai-powered-ad-video-creator',
    title: 'AI-Powered Ad & Video Creator',
    description: 'Text-to-video generation with brand voice and style adherence for bulk asset creation of thousands of hyper-personalized video ads and social media content.',
    icon: '🎬',
    category: 'Marketing',
    features: [
      'Text-to-video generation',
      'Brand voice and style adherence',
      'Bulk asset creation',
      'Multi-platform optimization',
      'Template library management',
      'Performance tracking'
    ],
    estimatedTime: '6-9 days',
    complexity: 'High',
    targetAudience: 'Marketing teams, ad agencies for creating thousands of hyper-personalized video ads and social media content',
    steps: [
      'Brand guidelines and voice configuration',
      'Text-to-video AI model setup',
      'Template library creation',
      'Batch processing pipeline setup',
      'Multi-platform format optimization',
      'Content approval workflow',
      'Asset management system',
      'Performance analytics integration'
    ],
    nodes: [
      'Brand Configuration Node',
      'Text Input Node',
      'AI Video Generation Node',
      'Template Library Node',
      'Batch Processing Node',
      'Format Optimization Node',
      'Asset Management Node',
      'Analytics Node'
    ]
  },
  // NEW Marketing Templates
  {
    id: 'ai-content-automation-suite',
    title: 'AI Content Automation Suite',
    description: 'Automated content creation, scheduling, and optimization across all digital channels with AI-powered writing, SEO optimization, and performance analytics.',
    icon: '✍️',
    category: 'Marketing',
    features: [
      'Automated blog post and article creation',
      'Social media content scheduling and optimization',
      'SEO optimization and keyword integration',
      'Multi-platform content adaptation',
      'Performance tracking and analytics',
      'Content calendar automation'
    ],
    estimatedTime: '5-8 days',
    complexity: 'Medium',
    targetAudience: 'Content marketing teams, digital agencies, and businesses needing consistent content creation across multiple channels',
    steps: [
      'Content strategy and brand voice setup',
      'AI writing model configuration',
      'SEO optimization integration',
      'Social media platform connections',
      'Content calendar automation setup',
      'Performance tracking implementation',
      'Content approval workflow',
      'Multi-platform optimization'
    ],
    nodes: [
      'Strategy Configuration Node',
      'AI Writing Engine Node',
      'SEO Optimization Node',
      'Platform Integration Node',
      'Scheduling Node',
      'Analytics Node',
      'Approval Workflow Node',
      'Performance Dashboard Node'
    ]
  },
  {
    id: 'ai-influencer-marketing-platform',
    title: 'AI Influencer Marketing Platform',
    description: 'Automated influencer discovery, campaign management, and ROI tracking with AI-powered matching, contract automation, and performance analytics.',
    icon: '🌟',
    category: 'Marketing',
    features: [
      'AI-powered influencer discovery and matching',
      'Automated outreach and contract management',
      'Campaign performance tracking',
      'ROI analysis and reporting',
      'Content approval workflows',
      'Multi-platform campaign coordination'
    ],
    estimatedTime: '6-9 days',
    complexity: 'High',
    targetAudience: 'Marketing teams and agencies managing influencer partnerships and campaigns across multiple social platforms',
    steps: [
      'Influencer database and criteria setup',
      'AI matching algorithm configuration',
      'Outreach automation setup',
      'Contract and payment integration',
      'Campaign tracking implementation',
      'Performance analytics setup',
      'ROI calculation engine',
      'Reporting dashboard creation'
    ],
    nodes: [
      'Database Integration Node',
      'AI Matching Node',
      'Outreach Engine Node',
      'Contract Management Node',
      'Campaign Tracker Node',
      'Analytics Node',
      'ROI Calculator Node',
      'Reporting Dashboard Node'
    ]
  },
  // Existing Sales Templates
  {
    id: 'strategic-investor-finder',
    title: 'Strategic Investor Finder',
    description: 'AI-powered investor matching with region and industry filtering, profile analysis and contact extraction for startups seeking funding.',
    icon: '💰',
    category: 'Sales',
    features: [
      'AI-powered investor matching',
      'Region and industry filtering',
      'Profile analysis and contact extraction',
      'Investment focus mapping',
      'Contact database integration',
      'Pitch deck optimization'
    ],
    estimatedTime: '5-8 days',
    complexity: 'Medium',
    targetAudience: 'Startups, founders seeking funding by automating the search for ideal investors and venture firms',
    steps: [
      'Startup profile and requirements setup',
      'Investor database integration',
      'AI matching algorithm configuration',
      'Filtering criteria setup (region, industry, stage)',
      'Contact extraction and verification',
      'Pitch deck customization',
      'Outreach sequence creation',
      'Follow-up and tracking system'
    ],
    nodes: [
      'Startup Profile Node',
      'Investor Database Node',
      'AI Matching Node',
      'Filtering Node',
      'Contact Extraction Node',
      'Profile Analysis Node',
      'Outreach Sequence Node',
      'Tracking Dashboard Node'
    ]
  },
  // NEW Sales Templates
  {
    id: 'ai-lead-nurturing-system',
    title: 'AI Lead Nurturing System',
    description: 'Automated lead scoring, personalized outreach, and conversion optimization with AI-driven content recommendations and behavioral analysis.',
    icon: '🎯',
    category: 'Sales',
    features: [
      'AI-powered lead scoring and qualification',
      'Personalized email sequence automation',
      'Behavioral analysis and content recommendations',
      'Sales funnel optimization',
      'Conversion tracking and analytics',
      'CRM integration and data sync'
    ],
    estimatedTime: '4-7 days',
    complexity: 'Medium',
    targetAudience: 'Sales teams, B2B companies, and agencies looking to automate lead nurturing and improve conversion rates',
    steps: [
      'Lead scoring criteria and model setup',
      'CRM integration and data mapping',
      'Email sequence automation configuration',
      'Behavioral tracking implementation',
      'Content recommendation engine setup',
      'Sales funnel optimization',
      'Conversion analytics setup',
      'Performance monitoring and tuning'
    ],
    nodes: [
      'Scoring Model Node',
      'CRM Integration Node',
      'Sequence Engine Node',
      'Behavior Tracker Node',
      'Content Recommender Node',
      'Funnel Optimizer Node',
      'Analytics Node',
      'Performance Dashboard Node'
    ]
  },
  {
    id: 'sales-forecasting-pipeline-automation',
    title: 'Sales Forecasting & Pipeline Automation',
    description: 'AI-powered sales forecasting with pipeline management, deal probability analysis, and automated reporting for accurate revenue predictions.',
    icon: '📈',
    category: 'Sales',
    features: [
      'AI-powered sales forecasting',
      'Pipeline management automation',
      'Deal probability analysis',
      'Revenue prediction algorithms',
      'Automated reporting and alerts',
      'Sales team performance tracking'
    ],
    estimatedTime: '5-8 days',
    complexity: 'High',
    targetAudience: 'Sales organizations, revenue teams, and businesses needing accurate sales forecasting and pipeline management',
    steps: [
      'Historical data analysis and model training',
      'Pipeline configuration and setup',
      'Deal scoring algorithms implementation',
      'Forecasting model deployment',
      'Automated reporting setup',
      'Alert system configuration',
      'Performance tracking implementation',
      'Model refinement and optimization'
    ],
    nodes: [
      'Data Analysis Node',
      'Pipeline Manager Node',
      'Deal Scoring Node',
      'Forecasting Engine Node',
      'Reporting Node',
      'Alert System Node',
      'Performance Tracker Node',
      'Model Optimizer Node'
    ]
  },
  // Existing Research Templates
  {
    id: 'competitive-intelligence-agent',
    title: 'Competitive & Market Intelligence Agent',
    description: 'Automated competitor monitoring with AI summarization of reports and news, plus real-time alerting on market shifts for strategic insights.',
    icon: '📊',
    category: 'Research',
    features: [
      'Automated competitor monitoring',
      'AI summarization of reports and news',
      'Real-time alerting on market shifts',
      'Market trend analysis',
      'Competitive positioning insights',
      'Strategic recommendations'
    ],
    estimatedTime: '4-7 days',
    complexity: 'Medium',
    targetAudience: 'Business strategists, product managers for daily distilled insights on competitors and industry trends',
    steps: [
      'Competitor list and monitoring sources setup',
      'News and report collection pipeline',
      'AI summarization model integration',
      'Market shift detection algorithms',
      'Alert system configuration',
      'Dashboard and reporting setup',
      'Strategic insight generation',
      'Automated recommendations engine'
    ],
    nodes: [
      'Competitor Monitoring Node',
      'Data Collection Node',
      'AI Summarization Node',
      'Market Analysis Node',
      'Alert System Node',
      'Dashboard Node',
      'Insight Generation Node',
      'Recommendation Engine Node'
    ]
  },
  // NEW Research Templates
  {
    id: 'market-research-automation-platform',
    title: 'Market Research Automation Platform',
    description: 'Automated market research with survey deployment, data collection, analysis, and AI-powered insights generation for comprehensive market understanding.',
    icon: '🔍',
    category: 'Research',
    features: [
      'Automated survey creation and deployment',
      'Multi-channel data collection',
      'Real-time data analysis and visualization',
      'Market segmentation analysis',
      'Consumer behavior insights',
      'Competitive landscape mapping'
    ],
    estimatedTime: '6-9 days',
    complexity: 'High',
    targetAudience: 'Market research teams, product managers, and businesses needing automated market insights and consumer behavior analysis',
    steps: [
      'Survey design and question bank setup',
      'Multi-channel deployment configuration',
      'Data collection pipeline setup',
      'Analysis algorithms implementation',
      'Visualization dashboard creation',
      'Insight generation engine',
      'Report automation setup',
      'Continuous monitoring setup'
    ],
    nodes: [
      'Survey Builder Node',
      'Deployment Engine Node',
      'Data Collector Node',
      'Analysis Engine Node',
      'Visualization Node',
      'Insight Generator Node',
      'Report Generator Node',
      'Monitoring Node'
    ]
  },
  {
    id: 'trend-prediction-forecasting-agent',
    title: 'Trend Prediction & Forecasting Agent',
    description: 'AI-powered trend analysis with predictive modeling, market forecasting, and early warning systems for strategic decision making.',
    icon: '🔮',
    category: 'Research',
    features: [
      'AI-powered trend detection and analysis',
      'Predictive market modeling',
      'Early warning system alerts',
      'Industry trend forecasting',
      'Consumer behavior predictions',
      'Strategic planning insights'
    ],
    estimatedTime: '7-10 days',
    complexity: 'Very High',
    targetAudience: 'Strategic planning teams, business analysts, and organizations needing predictive insights for future planning',
    steps: [
      'Historical trend data collection',
      'Predictive model training and validation',
      'Real-time monitoring setup',
      'Alert system configuration',
      'Forecasting engine deployment',
      'Strategic insight generation',
      'Reporting dashboard creation',
      'Model continuous improvement'
    ],
    nodes: [
      'Data Collection Node',
      'Model Training Node',
      'Monitoring Node',
      'Alert System Node',
      'Forecasting Engine Node',
      'Insight Generator Node',
      'Dashboard Node',
      'Model Optimizer Node'
    ]
  },
  // Existing Operations Templates
  {
    id: 'ai-supply-chain-optimizer',
    title: 'AI-Powered Supply Chain Optimizer',
    description: 'Predictive demand forecasting with digital twin simulation and automated inventory and logistics routing for resilient, self-optimizing supply chains.',
    icon: '🚛',
    category: 'Operations',
    features: [
      'Predictive demand forecasting',
      'Digital twin simulation',
      'Automated inventory and logistics routing',
      'Risk assessment and mitigation',
      'Cost optimization algorithms',
      'Real-time monitoring'
    ],
    estimatedTime: '10-14 days',
    complexity: 'Very High',
    targetAudience: 'Manufacturing, logistics, and e-commerce companies for creating resilient, self-optimizing supply chains',
    steps: [
      'Supply chain data integration and mapping',
      'Digital twin model creation',
      'Predictive forecasting algorithms setup',
      'Inventory optimization rules engine',
      'Logistics routing automation',
      'Risk assessment framework',
      'Real-time monitoring dashboard',
      'Continuous optimization feedback loop'
    ],
    nodes: [
      'Data Integration Node',
      'Digital Twin Node',
      'Forecasting Node',
      'Inventory Optimization Node',
      'Logistics Routing Node',
      'Risk Assessment Node',
      'Monitoring Dashboard Node',
      'Optimization Engine Node'
    ]
  },
  {
    id: 'intelligent-document-processing',
    title: 'Intelligent Document Processing Flow',
    description: 'Automated data extraction from invoices/contracts with Natural Language Processing for context understanding, compliance checking and data routing.',
    icon: '📄',
    category: 'Operations',
    features: [
      'Automated data extraction from invoices/contracts',
      'Natural Language Processing (NLP) for context understanding',
      'Compliance checking and data routing',
      'Document classification',
      'Validation and error handling',
      'Integration with existing systems'
    ],
    estimatedTime: '5-8 days',
    complexity: 'High',
    targetAudience: 'Organizations in finance, legal, and logistics handling high volumes of unstructured documents',
    steps: [
      'Document type classification setup',
      'OCR and data extraction pipeline',
      'NLP model for context understanding',
      'Compliance rule engine configuration',
      'Data validation and error handling',
      'Routing and workflow automation',
      'Integration with existing systems',
      'Performance monitoring and optimization'
    ],
    nodes: [
      'Document Input Node',
      'Classification Node',
      'OCR Extraction Node',
      'NLP Processing Node',
      'Compliance Check Node',
      'Data Validation Node',
      'Routing Engine Node',
      'Integration Node'
    ]
  },
  // NEW Operations Templates
  {
    id: 'smart-inventory-management-system',
    title: 'Smart Inventory Management System',
    description: 'AI-powered inventory optimization with demand prediction, automated reordering, and multi-location stock management for efficient operations.',
    icon: '📦',
    category: 'Operations',
    features: [
      'AI-powered demand forecasting',
      'Automated reordering systems',
      'Multi-location inventory tracking',
      'Stock optimization algorithms',
      'Real-time inventory alerts',
      'Supplier management integration'
    ],
    estimatedTime: '6-9 days',
    complexity: 'High',
    targetAudience: 'Retailers, manufacturers, and distribution companies managing inventory across multiple locations and suppliers',
    steps: [
      'Inventory data integration and mapping',
      'Demand forecasting model setup',
      'Reordering algorithm configuration',
      'Multi-location tracking setup',
      'Alert system implementation',
      'Supplier integration setup',
      'Performance monitoring dashboard',
      'Optimization feedback loop'
    ],
    nodes: [
      'Data Integration Node',
      'Forecasting Node',
      'Reordering Engine Node',
      'Location Tracker Node',
      'Alert System Node',
      'Supplier Integration Node',
      'Dashboard Node',
      'Optimizer Node'
    ]
  },
  {
    id: 'quality-control-automation',
    title: 'Quality Control & Assurance Automation',
    description: 'Automated quality inspection with computer vision, defect detection, and compliance monitoring for manufacturing and production environments.',
    icon: '🔍',
    category: 'Operations',
    features: [
      'Computer vision-based inspection',
      'Automated defect detection',
      'Quality compliance monitoring',
      'Statistical process control',
      'Real-time quality alerts',
      'Quality reporting and analytics'
    ],
    estimatedTime: '7-11 days',
    complexity: 'Very High',
    targetAudience: 'Manufacturing companies, quality assurance teams, and production facilities requiring automated quality control',
    steps: [
      'Vision system setup and calibration',
      'Defect detection algorithm training',
      'Quality standards configuration',
      'Inspection pipeline automation',
      'Compliance monitoring setup',
      'Alert system implementation',
      'Reporting dashboard creation',
      'Continuous improvement feedback'
    ],
    nodes: [
      'Vision System Node',
      'Detection Engine Node',
      'Standards Config Node',
      'Inspection Pipeline Node',
      'Compliance Monitor Node',
      'Alert System Node',
      'Reporting Node',
      'Improvement Engine Node'
    ]
  },
  // Existing Support Templates
  {
    id: 'proactive-customer-service',
    title: 'Proactive Customer Service Agent',
    description: 'Analysis of browsing patterns and search queries with proactive offer of help and troubleshooting guides, plus 24/7 multilingual support with human handoff.',
    icon: '🛟',
    category: 'Support',
    features: [
      'Analysis of browsing patterns and search queries',
      'Proactive offer of help and troubleshooting guides',
      '24/7 multilingual support with human handoff',
      'Sentiment analysis and escalation',
      'Knowledge base integration',
      'Performance tracking'
    ],
    estimatedTime: '6-9 days',
    complexity: 'High',
    targetAudience: 'E-commerce, SaaS companies transforming reactive support into proactive customer engagement',
    steps: [
      'Customer behavior tracking setup',
      'Browsing pattern analysis configuration',
      'Proactive help trigger rules',
      'Multilingual support integration',
      'Knowledge base connection',
      'Human handoff workflow',
      'Sentiment analysis implementation',
      'Performance monitoring and optimization'
    ],
    nodes: [
      'Behavior Tracking Node',
      'Pattern Analysis Node',
      'Proactive Trigger Node',
      'Help Offer Node',
      'Multilingual Support Node',
      'Knowledge Base Node',
      'Human Handoff Node',
      'Analytics Node'
    ]
  },
  // NEW Support Templates
  {
    id: 'intelligent-ticket-management-system',
    title: 'Intelligent Ticket Management System',
    description: 'AI-powered ticket routing, priority assignment, and resolution automation with sentiment analysis and SLA monitoring for efficient support operations.',
    icon: '🎫',
    category: 'Support',
    features: [
      'AI-powered ticket routing and assignment',
      'Automatic priority and urgency detection',
      'Sentiment analysis and escalation',
      'SLA monitoring and alerts',
      'Knowledge base auto-suggestions',
      'Performance analytics and reporting'
    ],
    estimatedTime: '5-8 days',
    complexity: 'Medium',
    targetAudience: 'Support teams, help desks, and customer service organizations managing high volumes of customer inquiries',
    steps: [
      'Ticket categorization setup',
      'AI routing algorithm configuration',
      'Priority detection model training',
      'SLA monitoring setup',
      'Knowledge base integration',
      'Escalation workflow automation',
      'Analytics dashboard creation',
      'Performance optimization'
    ],
    nodes: [
      'Categorization Node',
      'Routing Engine Node',
      'Priority Detector Node',
      'SLA Monitor Node',
      'Knowledge Base Node',
      'Escalation Engine Node',
      'Analytics Node',
      'Optimizer Node'
    ]
  },
  {
    id: 'ai-knowledge-base-automation',
    title: 'AI-Powered Knowledge Base Automation',
    description: 'Automated knowledge base creation, maintenance, and optimization with AI-generated content, self-learning systems, and user feedback integration.',
    icon: '📚',
    category: 'Support',
    features: [
      'Automated knowledge base article creation',
      'Self-learning content optimization',
      'User feedback integration',
      'Search optimization and recommendations',
      'Content performance analytics',
      'Multi-language content generation'
    ],
    estimatedTime: '4-7 days',
    complexity: 'Medium',
    targetAudience: 'Support teams, documentation specialists, and organizations maintaining comprehensive knowledge bases',
    steps: [
      'Knowledge base structure setup',
      'AI content generation model training',
      'Feedback collection system setup',
      'Search optimization implementation',
      'Performance tracking setup',
      'Multi-language support setup',
      'Content review workflow',
      'Continuous optimization system'
    ],
    nodes: [
      'Structure Setup Node',
      'Content Generator Node',
      'Feedback System Node',
      'Search Optimizer Node',
      'Performance Tracker Node',
      'Language Support Node',
      'Review Workflow Node',
      'Optimization Engine Node'
    ]
  },
  // Existing Security Templates
  {
    id: 'ai-fraud-detection-cybersecurity',
    title: 'AI Fraud Detection & Cybersecurity Sentinel',
    description: 'Real-time transaction and behavior analysis with anomaly and phishing detection, plus predictive threat identification for comprehensive security.',
    icon: '🛡️',
    category: 'Security',
    features: [
      'Real-time transaction and behavior analysis',
      'Anomaly and phishing detection',
      'Predictive threat identification',
      'Risk scoring algorithms',
      'Automated response systems',
      'Security reporting and compliance'
    ],
    estimatedTime: '8-12 days',
    complexity: 'Very High',
    targetAudience: 'Financial institutions, e-commerce platforms, and enterprises requiring advanced fraud prevention and cybersecurity',
    steps: [
      'Transaction monitoring setup',
      'Behavioral analysis model training',
      'Anomaly detection algorithms',
      'Phishing detection system',
      'Predictive threat modeling',
      'Risk scoring implementation',
      'Automated response triggers',
      'Security reporting and compliance'
    ],
    nodes: [
      'Transaction Monitor Node',
      'Behavior Analysis Node',
      'Anomaly Detection Node',
      'Phishing Detection Node',
      'Threat Prediction Node',
      'Risk Scoring Node',
      'Response Engine Node',
      'Compliance Reporting Node'
    ]
  },
  // NEW Security Templates
  {
    id: 'compliance-monitoring-reporting-system',
    title: 'Compliance Monitoring & Reporting System',
    description: 'Automated compliance monitoring with real-time policy enforcement, audit trail generation, and regulatory reporting for comprehensive compliance management.',
    icon: '📋',
    category: 'Security',
    features: [
      'Real-time compliance monitoring',
      'Policy enforcement automation',
      'Audit trail generation',
      'Regulatory reporting automation',
      'Risk assessment and mitigation',
      'Compliance dashboard and alerts'
    ],
    estimatedTime: '6-10 days',
    complexity: 'High',
    targetAudience: 'Financial institutions, healthcare organizations, and enterprises requiring strict regulatory compliance monitoring',
    steps: [
      'Compliance framework setup',
      'Policy rule engine configuration',
      'Monitoring system implementation',
      'Audit trail automation',
      'Reporting system setup',
      'Alert system configuration',
      'Dashboard creation',
      'Continuous compliance monitoring'
    ],
    nodes: [
      'Framework Setup Node',
      'Policy Engine Node',
      'Monitoring Node',
      'Audit Trail Node',
      'Reporting Node',
      'Alert System Node',
      'Dashboard Node',
      'Compliance Monitor Node'
    ]
  },
  {
    id: 'security-incident-response-automation',
    title: 'Security Incident Response Automation',
    description: 'Automated security incident detection, response coordination, and recovery processes with AI-powered threat analysis and remediation workflows.',
    icon: '🚨',
    category: 'Security',
    features: [
      'Automated incident detection and classification',
      'Response team coordination',
      'Threat analysis and containment',
      'Automated remediation workflows',
      'Incident documentation and reporting',
      'Post-incident analysis and improvement'
    ],
    estimatedTime: '7-11 days',
    complexity: 'Very High',
    targetAudience: 'Security operations centers (SOC), IT security teams, and organizations requiring rapid incident response',
    steps: [
      'Incident detection system setup',
      'Classification and prioritization setup',
      'Response workflow automation',
      'Containment and remediation setup',
      'Documentation system setup',
      'Reporting automation',
      'Post-incident analysis setup',
      'Continuous improvement system'
    ],
    nodes: [
      'Detection System Node',
      'Classification Node',
      'Response Workflow Node',
      'Containment Node',
      'Documentation Node',
      'Reporting Node',
      'Analysis Node',
      'Improvement Engine Node'
    ]
  }
];