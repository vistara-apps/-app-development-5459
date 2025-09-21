import React, { useState } from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { mockMarketBenchmarks } from '../services/mockData'
import { TrendingUp, TrendingDown, Target, Award } from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

function Benchmarking() {
  const [selectedIndustry, setSelectedIndustry] = useState('SaaS')
  const [selectedSegment, setSelectedSegment] = useState('B2B Analytics')

  const getStatusIcon = (status) => {
    switch (status) {
      case 'above_average':
        return <TrendingUp className="w-5 h-5 text-green-500" />
      case 'below_average':
        return <TrendingDown className="w-5 h-5 text-red-500" />
      default:
        return <Target className="w-5 h-5 text-yellow-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'above_average':
        return 'bg-green-500/10 border-green-500/20 text-green-500'
      case 'below_average':
        return 'bg-red-500/10 border-red-500/20 text-red-500'
      default:
        return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'above_average':
        return 'Above Average'
      case 'below_average':
        return 'Below Average'
      default:
        return 'At Average'
    }
  }

  // Convert percentage strings to numbers for comparison
  const parseValue = (value) => {
    if (typeof value === 'string') {
      return parseFloat(value.replace(/[^\d.-]/g, ''))
    }
    return value
  }

  const benchmarkChartData = {
    labels: mockMarketBenchmarks.map(b => b.metricName),
    datasets: [
      {
        label: 'Your Performance',
        data: mockMarketBenchmarks.map(b => parseValue(b.yourValue)),
        backgroundColor: 'hsl(214, 85%, 55%)',
      },
      {
        label: 'Market Average',
        data: mockMarketBenchmarks.map(b => parseValue(b.marketAverage)),
        backgroundColor: 'hsl(215, 20%, 65%)',
      },
      {
        label: 'Top Performers',
        data: mockMarketBenchmarks.map(b => parseValue(b.topPerformers)),
        backgroundColor: 'hsl(120, 100%, 40%)',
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
          maxRotation: 45,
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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm font-medium text-dark-text_secondary mb-1">Industry</label>
            <select 
              value={selectedIndustry} 
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text_primary"
            >
              <option value="SaaS">SaaS</option>
              <option value="E-commerce">E-commerce</option>
              <option value="FinTech">FinTech</option>
              <option value="HealthTech">HealthTech</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-dark-text_secondary mb-1">Segment</label>
            <select 
              value={selectedSegment} 
              onChange={(e) => setSelectedSegment(e.target.value)}
              className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text_primary"
            >
              <option value="B2B Analytics">B2B Analytics</option>
              <option value="Consumer Apps">Consumer Apps</option>
              <option value="Enterprise Software">Enterprise Software</option>
              <option value="Mobile Apps">Mobile Apps</option>
            </select>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 px-3 py-2 bg-primary/10 border border-primary/20 rounded-lg">
          <Award className="w-4 h-4 text-primary" />
          <span className="text-primary font-medium">Industry: {selectedIndustry}</span>
        </div>
      </div>

      {/* Benchmark Overview Chart */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Performance vs Market Benchmarks</h3>
        <div className="h-80">
          <Bar data={benchmarkChartData} options={chartOptions} />
        </div>
      </div>

      {/* Detailed Benchmark Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockMarketBenchmarks.map((benchmark) => (
          <div key={benchmark.benchmarkId} className="metric-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-dark-text_primary">{benchmark.metricName}</h3>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-lg border ${getStatusColor(benchmark.status)}`}>
                {getStatusIcon(benchmark.status)}
                <span className="text-sm font-medium">{getStatusText(benchmark.status)}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-dark-text_secondary">Your Performance</span>
                <span className="text-xl font-bold text-dark-text_primary">{benchmark.yourValue}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-dark-text_secondary">Market Average</span>
                <span className="text-dark-text_primary">{benchmark.marketAverage}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-dark-text_secondary">Top Performers</span>
                <span className="text-green-400 font-medium">{benchmark.topPerformers}</span>
              </div>
              
              {/* Progress bar showing position */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-dark-text_secondary mb-1">
                  <span>Below Avg</span>
                  <span>Market Avg</span>
                  <span>Top Performers</span>
                </div>
                <div className="w-full bg-dark-bg rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full relative"
                    style={{ 
                      width: benchmark.status === 'above_average' ? '75%' : 
                             benchmark.status === 'below_average' ? '25%' : '50%' 
                    }}
                  >
                    <div className="absolute right-0 top-0 w-2 h-2 bg-white rounded-full border-2 border-primary transform translate-x-1"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Market Insights */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Market Intelligence</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary mb-2">🎯 Competitive Advantage</h4>
            <p className="text-sm text-dark-text_secondary">
              Your customer retention rate puts you in the top 25% of {selectedIndustry} companies. Leverage this in sales conversations.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary mb-2">⚠️ Improvement Area</h4>
            <p className="text-sm text-dark-text_secondary">
              NPS score needs attention. Top performers achieve 65+ through proactive customer success programs.
            </p>
          </div>
          
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary mb-2">📈 Market Opportunity</h4>
            <p className="text-sm text-dark-text_secondary">
              {selectedIndustry} market growing at 23% CAGR. Your above-average metrics position you well for expansion.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Benchmarking