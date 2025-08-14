import Link from 'next/link'
import { ArrowRight, Shield, Search, BarChart3, Lock, Eye, Zap, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function HomePage() {
    return (
        <div className="min-h-screen bg-black">
            {/* Navigation */}
            <nav className="border-b border-purple-500/20 bg-black/50 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Shield className="h-8 w-8 text-purple-400" />
                            <span className="ml-2 text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                Shadow IT Radar
                            </span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href="/login">
                                <Button variant="outline" className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10">
                                    Sign In
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            Illuminate
                        </span>{' '}
                        <span className="text-white">Your</span>{' '}
                        <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                            Shadow IT
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Discover, monitor, and secure unauthorized applications in your organization.
                        Gain complete visibility into your digital attack surface with AI-powered threat detection.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/login">
                            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
                                Start Free Trial
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline" className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10">
                            Watch Demo
                            <Eye className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-purple-950/20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Advanced Shadow IT Detection
                        </h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Protect your organization with enterprise-grade security intelligence and real-time monitoring.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card className="bg-gray-900/50 border-purple-500/20 backdrop-blur-sm p-6 hover:bg-gray-900/70 transition-colors">
                            <div className="flex items-center mb-4">
                                <Search className="h-8 w-8 text-purple-400" />
                                <h3 className="text-xl font-semibold text-white ml-3">Smart Discovery</h3>
                            </div>
                            <p className="text-gray-300">
                                AI-powered scanning identifies unauthorized applications across your network,
                                cloud infrastructure, and endpoints in real-time.
                            </p>
                        </Card>

                        <Card className="bg-gray-900/50 border-purple-500/20 backdrop-blur-sm p-6 hover:bg-gray-900/70 transition-colors">
                            <div className="flex items-center mb-4">
                                <BarChart3 className="h-8 w-8 text-cyan-400" />
                                <h3 className="text-xl font-semibold text-white ml-3">Risk Analytics</h3>
                            </div>
                            <p className="text-gray-300">
                                Comprehensive risk scoring with detailed analytics on data access,
                                compliance violations, and security vulnerabilities.
                            </p>
                        </Card>

                        <Card className="bg-gray-900/50 border-purple-500/20 backdrop-blur-sm p-6 hover:bg-gray-900/70 transition-colors">
                            <div className="flex items-center mb-4">
                                <Lock className="h-8 w-8 text-purple-400" />
                                <h3 className="text-xl font-semibold text-white ml-3">Auto Remediation</h3>
                            </div>
                            <p className="text-gray-300">
                                Automated policy enforcement and remediation workflows to quickly
                                secure or remove unauthorized applications.
                            </p>
                        </Card>

                        <Card className="bg-gray-900/50 border-purple-500/20 backdrop-blur-sm p-6 hover:bg-gray-900/70 transition-colors">
                            <div className="flex items-center mb-4">
                                <Shield className="h-8 w-8 text-cyan-400" />
                                <h3 className="text-xl font-semibold text-white ml-3">Compliance Hub</h3>
                            </div>
                            <p className="text-gray-300">
                                Built-in compliance frameworks for SOC2, GDPR, HIPAA, and more
                                with automated reporting and audit trails.
                            </p>
                        </Card>

                        <Card className="bg-gray-900/50 border-purple-500/20 backdrop-blur-sm p-6 hover:bg-gray-900/70 transition-colors">
                            <div className="flex items-center mb-4">
                                <Zap className="h-8 w-8 text-purple-400" />
                                <h3 className="text-xl font-semibold text-white ml-3">Real-time Alerts</h3>
                            </div>
                            <p className="text-gray-300">
                                Instant notifications for high-risk applications with customizable
                                alert thresholds and integration with your security stack.
                            </p>
                        </Card>

                        <Card className="bg-gray-900/50 border-purple-500/20 backdrop-blur-sm p-6 hover:bg-gray-900/70 transition-colors">
                            <div className="flex items-center mb-4">
                                <CheckCircle className="h-8 w-8 text-cyan-400" />
                                <h3 className="text-xl font-semibold text-white ml-3">Easy Integration</h3>
                            </div>
                            <p className="text-gray-300">
                                Seamless integration with existing SIEM, ITSM, and security tools
                                through our comprehensive API and webhook system.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                99.9%
                            </div>
                            <div className="text-gray-300 text-lg">Detection Accuracy</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                                &lt;30s
                            </div>
                            <div className="text-gray-300 text-lg">Average Response Time</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                500+
                            </div>
                            <div className="text-gray-300 text-lg">Enterprise Customers</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-950/50 to-cyan-950/50">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Secure Your Organization?
                    </h2>
                    <p className="text-xl text-gray-300 mb-8">
                        Join hundreds of enterprises protecting their digital assets with Shadow IT Radar.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/login">
                            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
                                Start Free Trial
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline" className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10">
                            Contact Sales
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-purple-500/20 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <Shield className="h-6 w-6 text-purple-400" />
                            <span className="ml-2 text-lg font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                Shadow IT Radar
                            </span>
                        </div>
                        <div className="text-gray-400 text-sm">
                            © 2024 Shadow IT Radar. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
