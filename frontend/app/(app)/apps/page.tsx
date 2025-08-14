'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Filter, MoreHorizontal, AlertTriangle, CheckCircle, Clock, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useApps } from '@/hooks/useApps'

const getRiskColor = (risk: string) => {
  switch (risk.toLowerCase()) {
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

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'approved':
      return 'bg-green-500/10 text-green-400 border-green-500/20'
    case 'rejected':
      return 'bg-red-500/10 text-red-400 border-red-500/20'
    case 'pending':
      return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
    default:
      return 'bg-gray-500/10 text-gray-400 border-gray-500/20'
  }
}

const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case 'approved':
      return <CheckCircle className="h-4 w-4" />
    case 'rejected':
      return <AlertTriangle className="h-4 w-4" />
    case 'pending':
      return <Clock className="h-4 w-4" />
    default:
      return <Shield className="h-4 w-4" />
  }
}

export default function AppsPage() {
  const router = useRouter()
  const { apps, isLoading, isError } = useApps()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [riskFilter, setRiskFilter] = useState('all')

  const filteredApps = apps?.filter((app: any) => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || app.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesRisk = riskFilter === 'all' || app.risk_level.toLowerCase() === riskFilter.toLowerCase()

    return matchesSearch && matchesStatus && matchesRisk
  }) || []

  const handleRowClick = (appId: number) => {
    router.push(`/apps/${appId}`)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">Applications</h1>
        </div>

        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Card key={i} className="p-6 bg-gray-900/50 border-purple-500/20 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg" />
                  <div className="space-y-2">
                    <div className="w-32 h-4 bg-gray-700 rounded" />
                    <div className="w-24 h-3 bg-gray-700 rounded" />
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-6 bg-gray-700 rounded-full" />
                  <div className="w-20 h-6 bg-gray-700 rounded-full" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="p-8 text-center bg-gray-900/50 border-red-500/20">
          <AlertTriangle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Failed to Load Applications</h3>
          <p className="text-gray-400 mb-4">There was an error loading the applications list.</p>
          <Button onClick={() => window.location.reload()} variant="outline" className="border-red-500/30 text-red-300 hover:bg-red-500/10">
            Try Again
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Applications</h1>
          <p className="text-gray-400 mt-1">
            Manage and monitor all discovered applications in your organization
          </p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
          Export Data
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-6 bg-gray-900/50 border-purple-500/20">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search applications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>

            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Risk Levels</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400">
          Showing {filteredApps.length} of {apps?.length || 0} applications
        </p>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApps.length === 0 ? (
          <Card className="p-12 text-center bg-gray-900/50 border-purple-500/20">
            <Search className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No Applications Found</h3>
            <p className="text-gray-400">
              {searchQuery || statusFilter !== 'all' || riskFilter !== 'all'
                ? 'Try adjusting your search criteria or filters.'
                : 'No applications have been discovered yet.'}
            </p>
          </Card>
        ) : (
          filteredApps.map((app: any) => (
            <Card
              key={app.id}
              className="p-6 bg-gray-900/50 border-purple-500/20 hover:bg-gray-900/70 transition-colors cursor-pointer"
              onClick={() => handleRowClick(app.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {app.name.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white">{app.name}</h3>
                    <p className="text-gray-400 text-sm line-clamp-1">{app.description}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-gray-500">Category:</span>
                      <span className="text-xs text-gray-300">{app.category}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Risk Score</p>
                    <p className="text-lg font-semibold text-white">{app.risk_score}/100</p>
                  </div>

                  <Badge className={`${getRiskColor(app.risk_level)} border`}>
                    {app.risk_level.charAt(0).toUpperCase() + app.risk_level.slice(1)} Risk
                  </Badge>

                  <Badge className={`${getStatusColor(app.status)} border flex items-center gap-1`}>
                    {getStatusIcon(app.status)}
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </Badge>

                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {app.last_seen && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-xs text-gray-500">
                    Last seen: {new Date(app.last_seen).toLocaleDateString()}
                  </p>
                </div>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
