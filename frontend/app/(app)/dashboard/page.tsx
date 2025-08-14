'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/StatCard';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import {
  Shield,
  AlertTriangle,
  Activity,
  Users,
  TrendingUp,
  Database,
  Zap
} from 'lucide-react';

interface DashboardStats {
  totalApps: number;
  criticalAlerts: number;
  activeUsers: number;
  riskScore: number;
  newThisMonth: number;
  complianceRate: number;
}

interface ChartData {
  name: string;
  value: number;
  color?: string;
}

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [categoryData, setCategoryData] = useState<ChartData[]>([]);
  const [riskData, setRiskData] = useState<ChartData[]>([]);
  const [trendData, setTrendData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch apps to calculate stats
        const appsResponse = await api.get('/api/apps');
        const apps = appsResponse.data;

        // Calculate dashboard stats
        const totalApps = apps.length;
        const criticalAlerts = apps.filter((app: any) => app.risk_level === 'High').length;
        const activeUsers = apps.reduce((sum: number, app: any) => sum + (app.user_count || 0), 0);
        const riskScore = Math.round(apps.reduce((sum: number, app: any) => {
          const riskValue = app.risk_level === 'High' ? 8 : app.risk_level === 'Medium' ? 5 : 2;
          return sum + riskValue;
        }, 0) / apps.length);
        const newThisMonth = apps.filter((app: any) => {
          const created = new Date(app.created_at || app.first_seen || Date.now());
          const monthAgo = new Date();
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          return created > monthAgo;
        }).length;
        const complianceRate = Math.round(
          (apps.filter((app: any) => app.compliance_status === 'Compliant').length / totalApps) * 100
        );

        setStats({
          totalApps,
          criticalAlerts,
          activeUsers,
          riskScore,
          newThisMonth,
          complianceRate
        });

        // Process category data for pie chart
        const categoryMap = new Map();
        apps.forEach((app: any) => {
          const category = app.category || 'Unknown';
          categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
        });
        setCategoryData(
          Array.from(categoryMap.entries()).map(([name, value]) => ({ name, value }))
        );

        // Process risk data for bar chart
        const riskMap = new Map([
          ['Low', 0],
          ['Medium', 0],
          ['High', 0]
        ]);
        apps.forEach((app: any) => {
          const risk = app.risk_level || 'Low';
          riskMap.set(risk, (riskMap.get(risk) || 0) + 1);
        });
        setRiskData(
          Array.from(riskMap.entries()).map(([name, value]) => ({ name, value }))
        );

        // Mock trend data (in real app, this would come from API)
        setTrendData([
          { name: 'Jan', value: Math.max(0, totalApps - 30) },
          { name: 'Feb', value: Math.max(0, totalApps - 25) },
          { name: 'Mar', value: Math.max(0, totalApps - 20) },
          { name: 'Apr', value: Math.max(0, totalApps - 15) },
          { name: 'May', value: Math.max(0, totalApps - 10) },
          { name: 'Jun', value: totalApps }
        ]);

      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="space-y-0 pb-2">
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-muted rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-muted rounded w-3/4"></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-muted rounded w-1/3"></div>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor your Shadow IT landscape and security posture.
        </p>
      </div>

      {/* KPI Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={stats?.totalApps || 0}
          description={`${stats?.newThisMonth || 0} new this month`}
          icon={Database}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Critical Alerts"
          value={stats?.criticalAlerts || 0}
          description="High risk applications"
          icon={AlertTriangle}
          trend={{ value: 8, isPositive: false }}
        />
        <StatCard
          title="Active Users"
          value={stats?.activeUsers || 0}
          description="Across all applications"
          icon={Users}
          trend={{ value: 15, isPositive: true }}
        />
        <StatCard
          title="Risk Score"
          value={stats?.riskScore || 0}
          description={`${stats?.complianceRate || 0}% compliant`}
          icon={Shield}
          trend={{ value: 5, isPositive: stats?.riskScore ? stats.riskScore <= 5 : true }}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Application Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Application Categories
            </CardTitle>
            <CardDescription>
              Distribution of applications by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                  className="text-xs"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Risk Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Risk Distribution
            </CardTitle>
            <CardDescription>
              Applications by risk level
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={riskData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Growth Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Discovery Trend
            </CardTitle>
            <CardDescription>
              Application discovery over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Latest application discoveries and alerts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats?.newThisMonth ? (
              <div className="text-sm text-muted-foreground">
                {stats.newThisMonth} new applications discovered this month
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                No recent activity to display
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
