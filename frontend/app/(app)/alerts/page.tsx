'use client'

import { Bell, AlertTriangle, CheckCircle, Clock, Shield } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const mockAlerts = [
  {
    id: 1,
    title: 'High-Risk Application Detected',
    description: 'New application "UnknownApp" discovered with high security risk',
    severity: 'high',
    timestamp: '2024-01-15T10:30:00Z',
    status: 'unread'
  },
  {
    id: 2,
    title: 'Compliance Violation',
    description: 'Application "DataSync" violates GDPR data handling requirements',
    severity: 'medium',
    timestamp: '2024-01-15T09:15:00Z',
    status: 'read'
  },
  {
    id: 3,
    title: 'Policy Update Required',
    description: 'Review and update risk scoring policies for cloud applications',
    severity: 'low',
    timestamp: '2024-01-15T08:00:00Z',
    status: 'read'
  }
]

const getSeverityColor = (severity: string) => {
  switch (severity.toLowerCase()) {
    case 'high':
      return 'bg-red-500/10 text-red-400 border-red-500/20'
    case 'medium':
      return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
    case 'low':
      return 'bg-green-500/10 text-green-400 border-green-500/20'
    default:
      return 'bg-gray-500/10 text-gray-400 border-gray-500/20'
  }
}

const getSeverityIcon = (severity: string) => {
  switch (severity.toLowerCase()) {
    case 'high':
      return <AlertTriangle className="h-4 w-4" />
    case 'medium':
      return <Clock className="h-4 w-4" />
    case 'low':
      return <CheckCircle className="h-4 w-4" />
    default:
      return <Bell className="h-4 w-4" />
  }
}

export default function AlertsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Security Alerts</h1>
          <p className="text-gray-400 mt-1">
            Monitor and respond to security events and policy violations
          </p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
          Mark All Read
        </Button>
      </div>

      {/* Alert Statistics */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="p-6 bg-gray-900/50 border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Alerts</p>
              <p className="text-2xl font-bold text-white">23</p>
            </div>
            <Bell className="h-8 w-8 text-purple-400" />
          </div>
        </Card>

        <Card className="p-6 bg-gray-900/50 border-red-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Critical</p>
              <p className="text-2xl font-bold text-red-400">5</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-400" />
          </div>
        </Card>

        <Card className="p-6 bg-gray-900/50 border-yellow-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Warning</p>
              <p className="text-2xl font-bold text-yellow-400">12</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-400" />
          </div>
        </Card>

        <Card className="p-6 bg-gray-900/50 border-green-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Resolved</p>
              <p className="text-2xl font-bold text-green-400">156</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-400" />
          </div>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card className="bg-gray-900/50 border-purple-500/20">
        <div className="p-6 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-white">Recent Alerts</h3>
        </div>
        <div className="divide-y divide-gray-700">
          {mockAlerts.map((alert) => (
            <div key={alert.id} className="p-6 hover:bg-gray-800/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity).replace('text-', 'bg-').replace('bg-red-400', 'bg-red-500/20').replace('bg-yellow-400', 'bg-yellow-500/20').replace('bg-green-400', 'bg-green-500/20')}`}>
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-white">{alert.title}</h4>
                      {alert.status === 'unread' && (
                        <div className="w-2 h-2 bg-purple-400 rounded-full" />
                      )}
                    </div>
                    <p className="text-gray-300 mb-2">{alert.description}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(alert.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={`${getSeverityColor(alert.severity)} border`}>
                    {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                  </Badge>
                  <Button variant="outline" size="sm" className="border-gray-600 text-gray-400 hover:bg-gray-700">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Coming Soon */}
      <Card className="p-12 text-center bg-gray-900/50 border-purple-500/20">
        <Shield className="h-12 w-12 text-purple-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Advanced Alert Management Coming Soon</h3>
        <p className="text-gray-400 mb-6">
          Custom alert rules, integrations, and automated response workflows are in development.
        </p>
        <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
          Request Early Access
        </Button>
      </Card>
    </div>
  )
}
