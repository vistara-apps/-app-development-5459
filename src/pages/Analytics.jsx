import React, { useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import InsightCard from '../components/InsightCard'
import DataTable from '../components/DataTable'
import { mockInternalMetrics, generateTimeSeriesData } from '../services/mockData'
import { Calendar, Download, Filter } from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

function Analytics() {
  const [dateRange, setDateRange] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('users')
  
  const timeSeriesData = generateTimeSeriesData(30)
  
  // Enhanced line chart with multiple metrics
  const lineChartData = {
    labels: timeSeriesData.map(d => d.date),
    datasets: [
      {
        label: 'Daily Active Users',
        data: timeSeriesData.map(d => d.users),
        borderColor: 'hsl(214, 85%, 55%)',
        backgroundColor: 'hsl(214, 85%, 55%, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Sessions',
        data: timeSeriesData.map(d => d.value),
        borderColor: 'hsl(13, 99%, 50%)',
        backgroundColor: 'hsl(13, 99%, 50%, 0.1)',
        tension: 0.4,
      }
    ],
  }

  // User segmentation chart
  const doughnutData = {
    labels: ['New Users', 'Returning Users', 'Power Users', 'Enterprise'],
    datasets: [
      {
        data: [30, 45, 15, 10],
        backgroundColor: [
          'hsl(214, 85%, 55%)',
          'hsl(13, 99%, 50%)',
          'hsl(120, 100%, 50%)',
          'hsl(270, 100%, 50%)',
        ],
        borderWidth: 0,
      }
    ],
  }

  // Feature adoption chart
  const featureAdoptionData = {
    labels: ['Dashboard', 'Reports', 'Analytics', 'Integrations', 'API', 'Mobile'],
    datasets: [
      {
        label: 'Adoption Rate %',
        data: [95, 78, 65, 45, 32, 28],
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

  // Sample data for the funnel table
  const funnelData = [
    ['Landing Page Views', '45,234', '100%'],
    ['Sign-up Started', '12,567', '27.8%'],
    ['Sign-up Completed', '8,934', '19.7%'],
    ['First Login', '7,821', '17.3%'],
    ['Feature Used', '6,245', '13.8%'],
    ['Active User', '4,892', '10.8%']
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-dark-text_secondary" />
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text_primary"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
          
          <button className="flex items-center space-x-2 px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text_secondary hover:text-dark-text_primary">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80">
          <Download className="w-4 h-4" />
          <span>Export Data</span>
        </button>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {mockInternalMetrics.map((metric) => (
          <InsightCard
            key={metric.metricId}
            title={metric.name}
            value={metric.value}
            change={metric.change}
            trend={metric.trend}
            description={metric.description}
          />
        ))}
      </div>

      {/* Main Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Trends - Takes 2 columns */}
        <div className="lg:col-span-2 chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">User Engagement Trends</h3>
          <div className="h-80">
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        {/* User Segmentation */}
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">User Segmentation</h3>
          <div className="h-80">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      {/* Feature Adoption and Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Feature Adoption Rates</h3>
          <div className="h-64">
            <Bar data={featureAdoptionData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Conversion Funnel</h3>
          <DataTable
            headers={['Stage', 'Users', 'Conversion Rate']}
            data={funnelData}
            variant="static"
          />
        </div>
      </div>

      {/* Detailed Insights */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Deep Dive Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary mb-2">Peak Usage Hours</h4>
            <p className="text-sm text-dark-text_secondary">
              Highest activity between 9-11 AM and 2-4 PM EST. Consider scheduling feature releases during off-peak hours.
            </p>
          </div>
          
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary mb-2">Power User Behavior</h4>
            <p className="text-sm text-dark-text_secondary">
              Users who adopt 3+ features within first week have 85% higher retention rate.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary mb-2">Drop-off Analysis</h4>
            <p className="text-sm text-dark-text_secondary">
              28% of users abandon sign-up flow at email verification step. Consider implementing social login.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics