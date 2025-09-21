import React, { useState } from 'react'
import ConnectionStatusBadge from '../components/ConnectionStatusBadge'
import { mockConnections } from '../services/mockData'
import { Plus, RefreshCw, Settings, Database, ExternalLink } from 'lucide-react'

function Connections() {
  const [connections, setConnections] = useState(mockConnections)
  const [showAddModal, setShowAddModal] = useState(false)

  const handleRefreshConnection = (connectionId) => {
    setConnections(connections.map(conn => 
      conn.connectionId === connectionId 
        ? { ...conn, status: 'syncing', lastSync: new Date().toISOString().slice(0, 16).replace('T', ' ') }
        : conn
    ))
    
    // Simulate sync completion after 2 seconds
    setTimeout(() => {
      setConnections(prev => prev.map(conn => 
        conn.connectionId === connectionId 
          ? { ...conn, status: 'connected' }
          : conn
      ))
    }, 2000)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'border-green-500/20 bg-green-500/5'
      case 'disconnected':
        return 'border-red-500/20 bg-red-500/5'
      case 'syncing':
        return 'border-blue-500/20 bg-blue-500/5'
      default:
        return 'border-dark-border bg-dark-surface'
    }
  }

  const connectedCount = connections.filter(c => c.status === 'connected').length
  const totalMetrics = connections.reduce((acc, conn) => acc + conn.metrics.length, 0)

  const availablePlatforms = [
    { name: 'Google Analytics', description: 'Web analytics and user behavior tracking' },
    { name: 'Mixpanel', description: 'Product analytics and user engagement' },
    { name: 'Amplitude', description: 'Digital analytics and user insights' },
    { name: 'Stripe', description: 'Payment processing and revenue tracking' },
    { name: 'HubSpot', description: 'CRM and marketing automation' },
    { name: 'Salesforce', description: 'Customer relationship management' },
    { name: 'Intercom', description: 'Customer messaging and support' },
    { name: 'Zendesk', description: 'Customer service and support tickets' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-dark-text_primary">Data Connections</h2>
          <p className="text-dark-text_secondary">Manage your data sources and integrations</p>
        </div>
        
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80"
        >
          <Plus className="w-4 h-4" />
          <span>Add Connection</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Total Connections</h3>
            <Database className="w-4 h-4 text-dark-text_secondary" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">{connections.length}</p>
          <p className="text-sm text-dark-text_secondary mt-1">Active integrations</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Connected</h3>
            <div className="w-2 h-2 bg-green-500 rounded-full" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">{connectedCount}</p>
          <p className="text-sm text-green-500 mt-1">Successfully syncing</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Available Metrics</h3>
            <RefreshCw className="w-4 h-4 text-dark-text_secondary" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">{totalMetrics}</p>
          <p className="text-sm text-dark-text_secondary mt-1">Data points tracked</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dark-text_secondary">Last Sync</h3>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          </div>
          <p className="text-3xl font-bold text-dark-text_primary mt-2">2m</p>
          <p className="text-sm text-blue-500 mt-1">Minutes ago</p>
        </div>
      </div>

      {/* Connection Cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-dark-text_primary">Your Connections</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {connections.map((connection) => (
            <div key={connection.connectionId} className={`metric-card border-2 ${getStatusColor(connection.status)}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Database className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-dark-text_primary">{connection.platform}</h4>
                    <p className="text-sm text-dark-text_secondary">Last synced: {connection.lastSync}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <ConnectionStatusBadge variant={connection.status} />
                  <div className="flex space-x-1">
                    <button 
                      onClick={() => handleRefreshConnection(connection.connectionId)}
                      className="p-2 text-dark-text_secondary hover:text-dark-text_primary"
                      disabled={connection.status === 'syncing'}
                    >
                      <RefreshCw className={`w-4 h-4 ${connection.status === 'syncing' ? 'animate-spin' : ''}`} />
                    </button>
                    <button className="p-2 text-dark-text_secondary hover:text-dark-text_primary">
                      <Settings className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div>
                <h5 className="text-sm font-medium text-dark-text_secondary mb-2">Available Metrics ({connection.metrics.length})</h5>
                <div className="flex flex-wrap gap-2">
                  {connection.metrics.map((metric, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-dark-bg text-dark-text_primary text-xs rounded border border-dark-border"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
              
              {connection.status === 'disconnected' && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <p className="text-sm text-red-400">
                    Connection lost. Please check your API credentials and try reconnecting.
                  </p>
                  <button className="mt-2 px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600">
                    Reconnect
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Available Platforms */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Available Platforms</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availablePlatforms.filter(platform => 
            !connections.some(conn => conn.platform === platform.name)
          ).map((platform) => (
            <div key={platform.name} className="p-4 bg-dark-bg border border-dark-border rounded-lg hover:border-primary/20 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-dark-text_primary">{platform.name}</h4>
                <ExternalLink className="w-4 h-4 text-dark-text_secondary" />
              </div>
              <p className="text-sm text-dark-text_secondary mb-3">{platform.description}</p>
              <button className="w-full px-3 py-2 bg-primary/10 text-primary border border-primary/20 rounded hover:bg-primary/20 text-sm">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Integration Guidelines */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Integration Guidelines</h3>
        <div className="space-y-4">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">🔐 Security Best Practices</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              All connections use OAuth 2.0 or API keys with read-only permissions. Your credentials are encrypted and never stored in plain text.
            </p>
          </div>
          
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">⚡ Real-time Sync</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Data is synchronized every 15 minutes for most platforms. Critical metrics like revenue are updated in real-time.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h4 className="font-medium text-dark-text_primary">📊 Data Retention</h4>
            <p className="text-sm text-dark-text_secondary mt-1">
              Historical data is retained for 24 months. Upgrade to Enterprise for unlimited retention and custom export options.
            </p>
          </div>
        </div>
      </div>

      {/* Add Connection Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-dark-text_primary mb-4">Add New Connection</h3>
            <p className="text-dark-text_secondary mb-4">
              Select a platform to connect your data sources. We'll guide you through the authentication process.
            </p>
            <div className="space-y-2 mb-6">
              {availablePlatforms.slice(0, 4).map((platform) => (
                <button
                  key={platform.name}
                  className="w-full text-left p-3 bg-dark-bg border border-dark-border rounded hover:border-primary/20 transition-colors"
                >
                  <div className="font-medium text-dark-text_primary">{platform.name}</div>
                  <div className="text-sm text-dark-text_secondary">{platform.description}</div>
                </button>
              ))}
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text_primary hover:bg-dark-border/20"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Connections