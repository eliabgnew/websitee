Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        // Extract parameters from request body
        const requestData = await req.json();
        const { goal } = requestData;

        if (!goal || typeof goal !== 'string') {
            throw new Error('Goal parameter is required and must be a string');
        }

        // Get environment variables
        const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
        const anthropicApiKey = Deno.env.get('ANTHROPIC_API_KEY');

        let workflowPlan;

        // Try OpenAI first if available
        if (openaiApiKey) {
            try {
                const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${openaiApiKey}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        model: 'gpt-4',
                        messages: [
                            {
                                role: 'system',
                                content: `You are an expert automation consultant. Analyze automation goals and create detailed workflow plans with time estimates and complexity assessments. Respond only with valid JSON containing: title (string), steps (array of objects with id, title, description, icon, estimatedTime, complexity), estimatedCost (number), estimatedTime (string).`
                            },
                            {
                                role: 'user',
                                content: `Create an automation workflow for: "${goal}". Provide detailed steps with time estimates and complexity levels.`
                            }
                        ],
                        max_tokens: 1500,
                        temperature: 0.7,
                    }),
                });

                if (openaiResponse.ok) {
                    const openaiData = await openaiResponse.json();
                    const content = openaiData.choices[0]?.message?.content;
                    
                    if (content) {
                        try {
                            workflowPlan = JSON.parse(content);
                        } catch (parseError) {
                            console.log('OpenAI response not valid JSON, using fallback');
                        }
                    }
                }
            } catch (openaiError) {
                console.log('OpenAI API failed:', openaiError.message);
            }
        }

        // Try Anthropic if OpenAI failed or unavailable
        if (!workflowPlan && anthropicApiKey) {
            try {
                const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
                    method: 'POST',
                    headers: {
                        'x-api-key': anthropicApiKey,
                        'Content-Type': 'application/json',
                        'anthropic-version': '2023-06-01',
                    },
                    body: JSON.stringify({
                        model: 'claude-3-sonnet-20240229',
                        max_tokens: 1500,
                        messages: [
                            {
                                role: 'user',
                                content: `You are an expert automation consultant. Analyze automation goals and create detailed workflow plans with time estimates and complexity assessments. Create a workflow for: "${goal}". Respond with JSON containing: title (string), steps (array of objects with id, title, description, icon, estimatedTime, complexity), estimatedCost (number), estimatedTime (string).`
                            }
                        ],
                    }),
                });

                if (anthropicResponse.ok) {
                    const anthropicData = await anthropicResponse.json();
                    const content = anthropicData.content[0]?.text;
                    
                    if (content) {
                        try {
                            workflowPlan = JSON.parse(content);
                        } catch (parseError) {
                            console.log('Anthropic response not valid JSON, using fallback');
                        }
                    }
                }
            } catch (anthropicError) {
                console.log('Anthropic API failed:', anthropicError.message);
            }
        }

        // Fallback to intelligent parsing if AI APIs fail
        if (!workflowPlan) {
            workflowPlan = generateIntelligentFallback(goal);
        }

        // Validate the workflow plan structure
        if (!workflowPlan.title || !workflowPlan.steps || !Array.isArray(workflowPlan.steps)) {
            throw new Error('Invalid workflow plan structure generated');
        }

        // Calculate estimated cost if not provided
        if (!workflowPlan.estimatedCost) {
            const totalMinutes = workflowPlan.steps.reduce((total, step) => {
                const timeMatch = step.estimatedTime?.match(/(\d+)/);
                return total + (timeMatch ? parseInt(timeMatch[1]) : 10);
            }, 0);
            workflowPlan.estimatedCost = Math.round(totalMinutes * 25); // $25 per minute
        }

        if (!workflowPlan.estimatedTime) {
            const totalMinutes = workflowPlan.steps.reduce((total, step) => {
                const timeMatch = step.estimatedTime?.match(/(\d+)/);
                return total + (timeMatch ? parseInt(timeMatch[1]) : 10);
            }, 0);
            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;
            workflowPlan.estimatedTime = hours > 0 ? `${hours}h ${minutes}m` : `${minutes} minutes`;
        }

        // Return success response
        return new Response(JSON.stringify({ 
            data: workflowPlan,
            source: openaiApiKey ? 'openai' : (anthropicApiKey ? 'anthropic' : 'intelligent-fallback')
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('AI Workflow Generator error:', error);

        // Return error response
        const errorResponse = {
            error: {
                code: 'AI_WORKFLOW_GENERATION_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});

// Intelligent fallback function that analyzes the goal and generates appropriate workflows
function generateIntelligentFallback(goal: string): any {
    const goalLower = goal.toLowerCase();
    
    // Real estate leads
    if (goalLower.includes('real estate') || goalLower.includes('property') || goalLower.includes('lead')) {
        return {
            title: "Real Estate Lead Collection & Qualification System",
            steps: [
                {
                    id: "trigger",
                    title: "Property Listing Monitor",
                    description: "Continuously scan property listing websites and APIs for new listings",
                    icon: "🔍",
                    estimatedTime: "5 min setup",
                    complexity: "low"
                },
                {
                    id: "search",
                    title: "Data Extraction",
                    description: "Extract property details, pricing, and contact information",
                    icon: "📋",
                    estimatedTime: "15 min",
                    complexity: "medium"
                },
                {
                    id: "filter",
                    title: "Lead Qualification",
                    description: "Filter leads based on budget, location, and interest criteria",
                    icon: "🎯",
                    estimatedTime: "10 min",
                    complexity: "medium"
                },
                {
                    id: "store",
                    title: "CRM Integration",
                    description: "Automatically add qualified leads to your CRM system",
                    icon: "💾",
                    estimatedTime: "5 min",
                    complexity: "low"
                },
                {
                    id: "notify",
                    title: "Alert System",
                    description: "Send instant notifications for high-quality leads",
                    icon: "📱",
                    estimatedTime: "5 min",
                    complexity: "low"
                }
            ],
            estimatedCost: 1800,
            estimatedTime: "40 minutes"
        };
    }
    
    // Customer support
    if (goalLower.includes('customer support') || goalLower.includes('email') || goalLower.includes('response')) {
        return {
            title: "Smart Customer Support Email Response System",
            steps: [
                {
                    id: "trigger",
                    title: "Email Monitor",
                    description: "Continuously watch for incoming customer emails",
                    icon: "📧",
                    estimatedTime: "5 min setup",
                    complexity: "low"
                },
                {
                    id: "analyze",
                    title: "Intent Analysis",
                    description: "AI analyzes email content and determines customer intent",
                    icon: "🤖",
                    estimatedTime: "2 min",
                    complexity: "high"
                },
                {
                    id: "template",
                    title: "Response Generation",
                    description: "Generate appropriate responses using AI and templates",
                    icon: "✍️",
                    estimatedTime: "3 min",
                    complexity: "medium"
                },
                {
                    id: "review",
                    title: "Quality Check",
                    description: "Review and approve responses for complex issues",
                    icon: "✅",
                    estimatedTime: "5 min",
                    complexity: "medium"
                },
                {
                    id: "send",
                    title: "Auto Response",
                    description: "Send approved responses automatically",
                    icon: "🚀",
                    estimatedTime: "1 min",
                    complexity: "low"
                }
            ],
            estimatedCost: 2400,
            estimatedTime: "55 minutes"
        };
    }
    
    // Data synchronization
    if (goalLower.includes('sync') || goalLower.includes('crm') || goalLower.includes('integration')) {
        return {
            title: "Multi-Platform Data Synchronization System",
            steps: [
                {
                    id: "trigger",
                    title: "Sync Scheduler",
                    description: "Set up regular sync intervals (hourly/daily/real-time)",
                    icon: "⏰",
                    estimatedTime: "10 min setup",
                    complexity: "low"
                },
                {
                    id: "extract",
                    title: "Data Extraction",
                    description: "Pull data from all connected platforms and APIs",
                    icon: "📤",
                    estimatedTime: "15 min",
                    complexity: "medium"
                },
                {
                    id: "transform",
                    title: "Data Mapping",
                    description: "Transform and map data to match target format",
                    icon: "🔄",
                    estimatedTime: "20 min",
                    complexity: "medium"
                },
                {
                    id: "validate",
                    title: "Data Validation",
                    description: "Check for conflicts, duplicates, and inconsistencies",
                    icon: "🔍",
                    estimatedTime: "10 min",
                    complexity: "medium"
                },
                {
                    id: "import",
                    title: "Data Import",
                    description: "Update target systems with validated data",
                    icon: "📥",
                    estimatedTime: "15 min",
                    complexity: "high"
                }
            ],
            estimatedCost: 3000,
            estimatedTime: "70 minutes"
        };
    }
    
    // Generic automation
    return {
        title: "Custom Business Process Automation",
        steps: [
            {
                id: "trigger",
                title: "Process Trigger",
                description: "Set up triggers to initiate automation based on specified conditions",
                icon: "⚡",
                estimatedTime: "5 min setup",
                complexity: "low"
            },
            {
                id: "collect",
                title: "Data Collection",
                description: "Gather required information from specified sources",
                icon: "📊",
                estimatedTime: "10 min",
                complexity: "medium"
            },
            {
                id: "process",
                title: "Data Processing",
                description: "Process and transform collected data according to rules",
                icon: "⚙️",
                estimatedTime: "15 min",
                complexity: "medium"
            },
            {
                id: "execute",
                title: "Action Execution",
                description: "Perform required actions and updates to target systems",
                icon: "🎯",
                estimatedTime: "10 min",
                complexity: "medium"
            },
            {
                id: "notify",
                title: "Result Notification",
                description: "Notify stakeholders of completion and provide reports",
                icon: "📢",
                estimatedTime: "5 min",
                complexity: "low"
            }
        ],
        estimatedCost: 1500,
        estimatedTime: "45 minutes"
    };
}