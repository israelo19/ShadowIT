'use client'

import { User, Bell, Shield, Key, Palette, Globe } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">
          Manage your account, preferences, and system configuration
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <Card className="p-6 bg-gray-900/50 border-purple-500/20">
            <nav className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-purple-300 bg-purple-500/10">
                <User className="h-4 w-4 mr-2" />
                Profile
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white">
                <Shield className="h-4 w-4 mr-2" />
                Security
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white">
                <Key className="h-4 w-4 mr-2" />
                API Keys
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white">
                <Palette className="h-4 w-4 mr-2" />
                Appearance
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white">
                <Globe className="h-4 w-4 mr-2" />
                Integrations
              </Button>
            </nav>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <Card className="p-6 bg-gray-900/50 border-purple-500/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Profile Information</h3>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                Verified
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-gray-300">First Name</Label>
                  <Input
                    id="firstName"
                    defaultValue="John"
                    className="bg-gray-800/50 border-gray-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-gray-300">Last Name</Label>
                  <Input
                    id="lastName"
                    defaultValue="Doe"
                    className="bg-gray-800/50 border-gray-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-300">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="john.doe@company.com"
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="organization" className="text-gray-300">Organization</Label>
                <Input
                  id="organization"
                  defaultValue="Acme Corporation"
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
                Save Changes
              </Button>
            </div>
          </Card>

          {/* Appearance Settings */}
          <Card className="p-6 bg-gray-900/50 border-purple-500/20">
            <h3 className="text-lg font-semibold text-white mb-6">Appearance</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Theme</Label>
                  <p className="text-sm text-gray-400">Choose your preferred theme</p>
                </div>
                <ThemeToggle />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">High Contrast</Label>
                  <p className="text-sm text-gray-400">Increase contrast for better accessibility</p>
                </div>
                <Button variant="outline" size="sm" className="border-gray-600 text-gray-400">
                  Enable
                </Button>
              </div>
            </div>
          </Card>

          {/* Security Settings */}
          <Card className="p-6 bg-gray-900/50 border-purple-500/20">
            <h3 className="text-lg font-semibold text-white mb-6">Security</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Two-Factor Authentication</Label>
                  <p className="text-sm text-gray-400">Add an extra layer of security to your account</p>
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white" size="sm">
                  Enable 2FA
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Session Timeout</Label>
                  <p className="text-sm text-gray-400">Automatically sign out after inactivity</p>
                </div>
                <select className="px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-md text-white text-sm">
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>4 hours</option>
                  <option>Never</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Change Password</Label>
                  <p className="text-sm text-gray-400">Update your account password</p>
                </div>
                <Button variant="outline" size="sm" className="border-gray-600 text-gray-400 hover:bg-gray-700">
                  Change
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
