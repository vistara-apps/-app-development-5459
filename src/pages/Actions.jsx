import React, { useState } from 'react'
import ActionItem from '../components/ActionItem'
import { mockActions } from '../services/mockData'
import { Plus, Filter, CheckCircle, Clock, AlertCircle } from 'lucide-react'

function Actions() {
  const [actions, setActions] = useState(mockActions)
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('priority')

  const handleToggleAction = (actionId) => {
    setActions(actions.map(action => 
      action.id === actionId 
        ? { ...action, status: action.status === 'completed' ? 'pending' : 'completed' }
        : action
    ))
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'in_progress':
        return <Clock className="w-4 h-4 text-blue-500" />
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />
    }
  }

  const filteredActions = actions.filter(action => {
    if (filter === 'all') return true
    return action.status === filter
  })

  const sortedActions = [...filteredActions].sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        return b.priorityScore - a.priorityScore
      case 'dueDate':
        return new Date(a.dueDate) - new Date(b.dueDate)
      case 'status':
        const statusOrder = { 'pending': 3, 'in_progress': 2, 'completed': 1 }
        return statusOrder[b.status] - statusOrder[a.status]
      default:
        return 0
    }
  })

  const statusCounts = {
    all: actions.length,
    pending: actions.filter(a => a.status === 'pending').length,
    in_progress: actions.filter(a => a.status === 'in_progress').length,
    completed: actions.filter(a => a.status === 'completed').length,
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm font-medium text-dark-text_secondary mb-1">Filter by Status</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text_primary"
            >
              <option value="all">All Actions ({statusCounts.all})</option>
              <option value="pending">Pending ({statusCounts.pending})</option>
              <option value="in_progress">In Progress ({statusCounts.in_progress})</option>
              <option value="completed">Completed ({statusCounts.completed})</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-dark-text_secondary mb-1">Sort by</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text_primary"
            >
              <option value="priority">Priority Score</option>
              <option value="dueDate">Due Date</option>
              <option value="status">Status</option>
            </select>
          </div>
        </div>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80">
          <Plus className="w-4 h-4" />
          <span>Add Action</span>
        </button>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Total Actions</h3>
            <Filter className="w-4 h-4 text-dark-text_secondary" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">{statusCounts.all}</p>
          <p className="text-sm text-dark-text_secondary mt-1">Across all priorities</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Pending</h3>
            {getStatusIcon('pending')}
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">{statusCounts.pending}</p>
          <p className="text-sm text-yellow-500 mt-1">Awaiting action</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">In Progress</h3>
            {getStatusIcon('in_progress')}
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">{statusCounts.in_progress}</p>
          <p className="text-sm text-blue-500 mt-1">Currently active</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Completed</h3>
            {getStatusIcon('completed')}
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">{statusCounts.completed}</p>
          <p className="text-sm text-green-500 mt-1">Successfully finished</p>
        </div>
      </div>

      {/* Action Items */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-dark-text_primary">
          Prioritized Actions {filter !== 'all' && `(${filter.replace('_', ' ')})`}
        </h3>
        
        {sortedActions.length === 0 ? (
          <div className="text-center py-12 text-dark-text_secondary">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No actions found for the current filter.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedActions.map((action) => (
              <ActionItem 
                key={action.id} 
                action={action} 
                variant="checkbox" 
                onToggle={handleToggleAction}
              />
            ))}
          </div>
        )}
      </div>

      {/* AI Insights */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Prioritization Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">🎯 Next Best Action</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              User segmentation implementation has the highest impact score (95). Focus here for maximum ROI.
            </p>
          </div>
          
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">⚡ Quick Wins</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              A/B testing the onboarding flow can be completed in 1 week with significant impact on time-to-value.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">📊 Resource Allocation</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Current high-priority actions require 60% Product Team, 30% Growth Team, 10% Business Team capacity.
            </p>
          </div>
        </div>
      </div>

      {/* Action Reasoning Panel */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">AI Reasoning</h3>
        <div className="space-y-3">
          {sortedActions.slice(0, 3).map((action) => (
            <div key={action.id} className="p-3 bg-dark-bg border border-dark-border rounded-lg">
              <div className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${action.priority === 'high' ? 'bg-red-500' : action.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-dark-text_primary mb-1">
                    {action.description}
                  </h4>
                  <p className="text-xs text-dark-text_secondary">
                    <strong>AI Reasoning:</strong> {action.reasoning}
                  </p>
                </div>
                <span className="text-xs font-mono text-dark-text_secondary">
                  Score: {action.priorityScore}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Actions