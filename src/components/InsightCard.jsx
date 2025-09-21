import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

function InsightCard({ title, value, change, trend = 'neutral', description, className = '' }) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'positive':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'negative':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <Minus className="w-4 h-4 text-gray-500" />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'positive':
        return 'text-green-500'
      case 'negative':
        return 'text-red-500'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <div className={`metric-card ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-dark-text_secondary">{title}</h3>
        {getTrendIcon()}
      </div>
      
      <div className="mt-2">
        <p className="text-3xl font-bold text-dark-text_primary">{value}</p>
        {change && (
          <p className={`text-sm ${getTrendColor()} mt-1`}>
            {change} from last period
          </p>
        )}
      </div>
      
      {description && (
        <p className="text-sm text-dark-text_secondary mt-2">{description}</p>
      )}
    </div>
  )
}

export default InsightCard