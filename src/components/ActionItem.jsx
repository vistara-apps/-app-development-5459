import React from 'react'
import { CheckCircle, Circle, Clock } from 'lucide-react'

function ActionItem({ action, variant = 'checkbox', onToggle }) {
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

  const getStatusIcon = () => {
    if (action.status === 'completed') {
      return <CheckCircle className="w-5 h-5 text-green-500" />
    }
    return <Circle className="w-5 h-5 text-dark-text_secondary" />
  }

  return (
    <div className="metric-card">
      <div className="flex items-start space-x-3">
        {variant === 'checkbox' && (
          <button onClick={() => onToggle?.(action.id)} className="mt-0.5">
            {getStatusIcon()}
          </button>
        )}
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <div className={`w-2 h-2 rounded-full ${getPriorityColor(action.priority)}`} />
            <span className="text-xs font-medium text-dark-text_secondary uppercase">
              {action.priority} Priority
            </span>
            <span className="text-xs text-dark-text_secondary">
              Score: {action.priorityScore}
            </span>
          </div>
          
          <h4 className="text-sm font-medium text-dark-text_primary mb-1">
            {action.description}
          </h4>
          
          <div className="flex items-center space-x-4 text-xs text-dark-text_secondary">
            {action.assignedTo && (
              <span>Assigned to: {action.assignedTo}</span>
            )}
            {action.dueDate && (
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>Due: {action.dueDate}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ActionItem