import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import InsightCard from '../components/InsightCard'
import { mockInternalMetrics, generateTimeSeriesData } from '../services/mockData'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function Dashboard() {
  const timeSeriesData = generateTimeSeriesData(30)
  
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
        label: 'Daily Revenue',
        data: timeSeriesData.map(d => d.revenue),
        borderColor: 'hsl(13, 99%, 50%)',
        backgroundColor: 'hsl(13, 99%, 50%, 0.1)',
        tension: 0.4,
      }
    ],
  }

  const barChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Monthly Growth',
        data: [12, 19, 15, 25, 22, 30],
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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Key Metrics */}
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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">User Engagement Trends</h3>
          <div className="h-64">
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Monthly Growth</h3>
          <div className="h-64">
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Recent Insights */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">AI-Generated Insights</h3>
        <div className="space-y-4">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">🎯 Growth Opportunity Detected</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Your user retention rate is 4.2% above industry average. Consider expanding your customer success program to capitalize on this strength.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">⚠️ Action Required</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Customer acquisition cost has increased by 5.1%. Market data suggests implementing referral programs could reduce CAC by 15-20%.
            </p>
          </div>
          
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">✅ Performing Well</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Your time-to-value metrics are 33% better than market average. This competitive advantage should be highlighted in marketing materials.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard