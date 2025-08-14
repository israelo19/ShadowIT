'use client'

import { Shield, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function PoliciesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Security Policies</h1>
        <p className="text-gray-400 mt-1">
          Manage and configure security policies for application governance
        </p>
      </div>

      {/* Policy Categories */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6 bg-gray-900/50 border-purple-500/20">
          <div className="flex items-center mb-4">
            <Shield className="h-8 w-8 text-purple-400" />
            <h3 className="text-xl font-semibold text-white ml-3">Risk Policies</h3>
          </div>
          <p className="text-gray-300 mb-4">
            Configure risk scoring rules and thresholds for automatic application assessment.
          </p>
          <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
            <CheckCircle className="h-3 w-3 mr-1" />
            12 Active
          </Badge>
        </Card>

        <Card className="p-6 bg-gray-900/50 border-purple-500/20">
          <div className="flex items-center mb-4">
            <AlertTriangle className="h-8 w-8 text-yellow-400" />
            <h3 className="text-xl font-semibold text-white ml-3">Approval Workflows</h3>
          </div>
          <p className="text-gray-300 mb-4">
            Define approval processes and escalation paths for application requests.
          </p>
          <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
            <Clock className="h-3 w-3 mr-1" />
            5 Pending
          </Badge>
        </Card>

        <Card className="p-6 bg-gray-900/50 border-purple-500/20">
          <div className="flex items-center mb-4">
            <CheckCircle className="h-8 w-8 text-cyan-400" />
            <h3 className="text-xl font-semibold text-white ml-3">Compliance Rules</h3>
          </div>
          <p className="text-gray-300 mb-4">
            Enforce compliance requirements and regulatory standards automatically.
          </p>
          <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
            <CheckCircle className="h-3 w-3 mr-1" />
            8 Enforced
          </Badge>
        </Card>
      </div>

      {/* Coming Soon */}
      <Card className="p-12 text-center bg-gray-900/50 border-purple-500/20">
        <Shield className="h-12 w-12 text-purple-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Policy Management Coming Soon</h3>
        <p className="text-gray-400 mb-6">
          Advanced policy configuration and management features are in development.
        </p>
        <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
          Request Early Access
        </Button>
      </Card>
    </div>
  )
}
