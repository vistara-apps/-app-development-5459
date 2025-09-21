import React from 'react'
import { CheckCircle, XCircle, RotateCw } from 'lucide-react'

function ConnectionStatusBadge({ status, variant = 'connected' }) {
  const getStatusConfig = () => {
    switch (variant) {
      case 'connected':
        return {
          icon: CheckCircle,
          text: 'Connected',
          className: 'bg-green-100 text-green-800 border-green-200'
        }
      case 'disconnected':
        return {
          icon: XCircle,
          text: 'Disconnected',
          className: 'bg-red-100 text-red-800 border-red-200'
        }
      case 'syncing':
        return {
          icon: RotateCw,
          text: 'Syncing',
          className: 'bg-blue-100 text-blue-800 border-blue-200'
        }
      default:
        return {
          icon: CheckCircle,
          text: status,
          className: 'bg-gray-100 text-gray-800 border-gray-200'
        }
    }
  }

  const config = getStatusConfig()
  const Icon = config.icon

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}>
      <Icon className={`w-3 h-3 mr-1 ${variant === 'syncing' ? 'animate-spin' : ''}`} />
      {config.text}
    </span>
  )
}

export default ConnectionStatusBadge