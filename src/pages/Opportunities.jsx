import React, { useState } from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import { mockOpportunities } from '../services/mockData'
import { DollarSign, Clock, TrendingUp, Target, Star } from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

function Opportunities() {
  const [sortBy, setSortBy] = useState('priority')
  const [filterBy, setFilterBy] = useState('all')

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500'
      case 'medium':
        return 'bg-yellow-500'
      case 'low':
        return 'bg-green-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getConfidenceColor = (confidence) => {
    switch (confidence) {
      case 'High':
        return 'text-green-400'
      case 'Medium':
        return 'text-yellow-400'
      case 'Low':
        return 'text-red-400'
      default:
        return 'text-gray-400'
    }
  }

  // Market size breakdown
  const marketSizeData = {
    labels: mockOpportunities.map(opp => opp.title),
    datasets: [
      {
        data: mockOpportunities.map(opp => parseFloat(opp.marketSize.replace(/[^\d.-]/g, ''))),
        backgroundColor: [
          'hsl(214, 85%, 55%)',
          'hsl(13, 99%, 50%)',
          'hsl(120, 100%, 40%)',
        ],
        borderWidth: 0,
      }
    ],
  }

  // Revenue potential chart
  const revenueChartData = {
    labels: mockOpportunities.map(opp => opp.title),
    datasets: [
      {
        label: 'Potential Revenue ($K)',
        data: mockOpportunities.map(opp => parseFloat(opp.potentialRevenue.replace(/[^\d.-]/g, ''))),
        backgroundColor: 'hsl(214, 85%, 55%)',
      }
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'hsl(215, 20%, 65%)',
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: 'hsl(215, 20%, 65%)',
        },
        grid: {
          color: 'hsl(217, 32%, 17%)',
        }
      },
      y: {
        ticks: {
          color: 'hsl(215, 20%, 65%)',
        },
        grid: {
          color: 'hsl(217, 32%, 17%)',
        }
      }
    }
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'hsl(215, 20%, 65%)',
          padding: 20,
        }
      }
    }
  }

  const filteredOpportunities = mockOpportunities.filter(opp => {
    if (filterBy === 'all') return true
    return opp.priority === filterBy
  })

  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      case 'revenue':
        return parseFloat(b.potentialRevenue.replace(/[^\d.-]/g, '')) - parseFloat(a.potentialRevenue.replace(/[^\d.-]/g, ''))
      case 'marketSize':
        return parseFloat(b.marketSize.replace(/[^\d.-]/g, '')) - parseFloat(a.marketSize.replace(/[^\d.-]/g, ''))
      default:
        return 0
    }
  })

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm font-medium text-dark-text_secondary mb-1">Sort by</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text_primary"
            >
              <option value="priority">Priority</option>
              <option value="revenue">Revenue Potential</option>
              <option value="marketSize">Market Size</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-dark-text_secondary mb-1">Filter</label>
            <select 
              value={filterBy} 
              onChange={(e) => setFilterBy(e.target.value)}
              className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text_primary"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 px-3 py-2 bg-green-500/10 border border-green-500/20 rounded-lg">
          <Target className="w-4 h-4 text-green-500" />
          <span className="text-green-500 font-medium">{filteredOpportunities.length} Opportunities</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Total Market Size</h3>
            <DollarSign className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">$4.4B</p>
          <p className="text-sm text-green-500 mt-1">Combined addressable market</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Revenue Potential</h3>
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">$860K</p>
          <p className="text-sm text-primary mt-1">12-month projection</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">High Priority</h3>
            <Star className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">1</p>
          <p className="text-sm text-red-500 mt-1">Immediate action required</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Avg. Timeframe</h3>
            <Clock className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">6-9</p>
          <p className="text-sm text-yellow-500 mt-1">Months to market</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Market Size Distribution</h3>
          <div className="h-64">
            <Doughnut data={marketSizeData} options={doughnutOptions} />
          </div>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Revenue Potential Comparison</h3>
          <div className="h-64">
            <Bar data={revenueChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Opportunity Cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-dark-text_primary">Market Opportunities</h3>
        {sortedOpportunities.map((opportunity) => (
          <div key={opportunity.id} className="metric-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${getPriorityColor(opportunity.priority)}`} />
                  <span className="text-xs font-medium text-dark-text_secondary uppercase">
                    {opportunity.priority} Priority
                  </span>
                  <span className={`text-xs font-medium ${getConfidenceColor(opportunity.confidence)}`}>
                    {opportunity.confidence} Confidence
                  </span>
                </div>
                <h4 className="text-xl font-bold text-dark-text_primary mb-2">{opportunity.title}</h4>
                <p className="text-dark-text_secondary mb-4">{opportunity.description}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <span className="text-xs font-medium text-dark-text_secondary">Market Size</span>
                <p className="text-lg font-bold text-dark-text_primary">{opportunity.marketSize}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-dark-text_secondary">Revenue Potential</span>
                <p className="text-lg font-bold text-green-400">{opportunity.potentialRevenue}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-dark-text_secondary">Timeframe</span>
                <p className="text-lg font-bold text-dark-text_primary">{opportunity.timeframe}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-dark-text_secondary">Action</span>
                <button className="mt-1 px-3 py-1 bg-primary text-white text-sm rounded-lg hover:bg-primary/80">
                  Analyze
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">AI-Powered Recommendations</h3>
        <div className="space-y-4">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">🎯 Priority Focus</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Enterprise Segment Expansion shows highest ROI potential with your current capabilities. Consider immediate resource allocation.
            </p>
          </div>
          
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">💡 Quick Win</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              AI-Powered Insights Feature can be developed with existing ML capabilities. Fast time-to-market with medium investment.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">📊 Data-Driven Insight</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Mobile app development shows growing market demand (28% YoY growth) but requires significant resources. Consider strategic partnerships.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Opportunities