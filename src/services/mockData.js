import { format, subDays, subMonths } from 'date-fns'

// Generate mock time series data
export const generateTimeSeriesData = (days = 30) => {
  const data = []
  for (let i = days; i >= 0; i--) {
    const date = subDays(new Date(), i)
    data.push({
      date: format(date, 'MMM dd'),
      value: Math.floor(Math.random() * 1000) + 500,
      users: Math.floor(Math.random() * 500) + 200,
      revenue: Math.floor(Math.random() * 5000) + 2000,
    })
  }
  return data
}

// Mock internal metrics
export const mockInternalMetrics = [
  {
    metricId: '1',
    name: 'Daily Active Users',
    value: '12,543',
    change: '+8.2%',
    trend: 'positive',
    description: 'Users who engaged with the product in the last 24 hours'
  },
  {
    metricId: '2',
    name: 'Monthly Recurring Revenue',
    value: '$89,234',
    change: '+12.4%',
    trend: 'positive',
    description: 'Predictable revenue generated monthly'
  },
  {
    metricId: '3',
    name: 'Churn Rate',
    value: '3.2%',
    change: '-0.8%',
    trend: 'positive',
    description: 'Percentage of customers who cancelled'
  },
  {
    metricId: '4',
    name: 'Customer Acquisition Cost',
    value: '$156',
    change: '+5.1%',
    trend: 'negative',
    description: 'Average cost to acquire a new customer'
  }
]

// Mock market benchmarks
export const mockMarketBenchmarks = [
  {
    benchmarkId: '1',
    metricName: 'Customer Retention Rate',
    industry: 'SaaS',
    segment: 'B2B Analytics',
    yourValue: '94.2%',
    marketAverage: '91.5%',
    topPerformers: '97.8%',
    status: 'above_average'
  },
  {
    benchmarkId: '2',
    metricName: 'Time to Value',
    industry: 'SaaS',
    segment: 'B2B Analytics',
    yourValue: '14 days',
    marketAverage: '21 days',
    topPerformers: '7 days',
    status: 'above_average'
  },
  {
    benchmarkId: '3',
    metricName: 'Net Promoter Score',
    industry: 'SaaS',
    segment: 'B2B Analytics',
    yourValue: '42',
    marketAverage: '48',
    topPerformers: '65',
    status: 'below_average'
  },
  {
    benchmarkId: '4',
    metricName: 'Monthly Churn Rate',
    industry: 'SaaS',
    segment: 'B2B Analytics',
    yourValue: '3.2%',
    marketAverage: '5.1%',
    topPerformers: '2.1%',
    status: 'above_average'
  }
]

// Mock market opportunities
export const mockOpportunities = [
  {
    id: '1',
    title: 'Enterprise Segment Expansion',
    description: 'Target Fortune 500 companies with advanced analytics needs',
    marketSize: '$2.3B',
    potentialRevenue: '$450K',
    timeframe: '6-12 months',
    confidence: 'High',
    priority: 'high'
  },
  {
    id: '2',
    title: 'AI-Powered Insights Feature',
    description: 'Develop machine learning capabilities for predictive analytics',
    marketSize: '$890M',
    potentialRevenue: '$230K',
    timeframe: '3-6 months',
    confidence: 'Medium',
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Mobile App Development',
    description: 'Create native mobile apps for iOS and Android platforms',
    marketSize: '$1.2B',
    potentialRevenue: '$180K',
    timeframe: '9-12 months',
    confidence: 'Medium',
    priority: 'low'
  }
]

// Mock prioritized actions
export const mockActions = [
  {
    id: '1',
    description: 'Implement advanced user segmentation to improve retention rates',
    priorityScore: 95,
    priority: 'high',
    status: 'pending',
    assignedTo: 'Product Team',
    dueDate: '2024-02-15',
    reasoning: 'High correlation between user segmentation and retention improvement'
  },
  {
    id: '2',
    description: 'Launch A/B test for new onboarding flow to reduce time-to-value',
    priorityScore: 87,
    priority: 'high',
    status: 'in_progress',
    assignedTo: 'Growth Team',
    dueDate: '2024-02-08',
    reasoning: 'Market data shows 40% improvement potential in time-to-value metric'
  },
  {
    id: '3',
    description: 'Develop competitive pricing strategy based on market analysis',
    priorityScore: 76,
    priority: 'medium',
    status: 'pending',
    assignedTo: 'Business Team',
    dueDate: '2024-02-20',
    reasoning: 'Pricing optimization can increase revenue by 15-25%'
  },
  {
    id: '4',
    description: 'Create customer success playbook for enterprise accounts',
    priorityScore: 68,
    priority: 'medium',
    status: 'completed',
    assignedTo: 'Customer Success',
    dueDate: '2024-01-30',
    reasoning: 'Enterprise retention rates 23% below market average'
  },
  {
    id: '5',
    description: 'Optimize mobile user experience based on usage analytics',
    priorityScore: 45,
    priority: 'low',
    status: 'pending',
    assignedTo: 'Engineering Team',
    dueDate: '2024-03-01',
    reasoning: 'Mobile engagement rates show room for improvement'
  }
]

// Mock data connections
export const mockConnections = [
  {
    connectionId: '1',
    platform: 'Google Analytics',
    status: 'connected',
    lastSync: '2024-01-20 14:30',
    metrics: ['Page Views', 'Sessions', 'Bounce Rate', 'Conversion Rate']
  },
  {
    connectionId: '2',
    platform: 'Mixpanel',
    status: 'syncing',
    lastSync: '2024-01-20 14:25',
    metrics: ['Events', 'Funnels', 'Cohorts', 'Revenue Tracking']
  },
  {
    connectionId: '3',
    platform: 'Stripe',
    status: 'connected',
    lastSync: '2024-01-20 14:28',
    metrics: ['MRR', 'Churn', 'ARPU', 'Customer LTV']
  },
  {
    connectionId: '4',
    platform: 'Amplitude',
    status: 'disconnected',
    lastSync: '2024-01-19 09:15',
    metrics: ['User Retention', 'Feature Adoption', 'User Journeys']
  }
]