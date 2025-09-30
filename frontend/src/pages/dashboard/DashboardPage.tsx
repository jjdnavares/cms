import { useState, useEffect } from 'react';
import { FileText, Image, Database, Activity, BarChart3, Lightbulb, CloudUpload, Settings } from 'lucide-react';
import { StatCard } from '../../components/dashboard/StatCard';
import { ActivityChart } from '../../components/dashboard/ActivityChart';
import { RecentActivity } from '../../components/dashboard/RecentActivity';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

export function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [chartPeriod, setChartPeriod] = useState<'day' | 'week' | 'month' | 'year'>('week');
  
  // In a real application, these would be fetched from an API
  const [stats, setStats] = useState({
    contentTypes: 0,
    contentEntries: 0,
    mediaAssets: 0,
    apiRequests: 0,
    pageViews: 0
  });
  
  const [chartData, setChartData] = useState<Array<{ label: string; value: number }>>([]);
  const [activities, setActivities] = useState<Array<any>>([]);

  useEffect(() => {
    // In a real application, this would be an API call
    setLoading(true);
    
    // Mock data
    setTimeout(() => {
      setStats({
        contentTypes: 5,
        contentEntries: 28,
        mediaAssets: 42,
        apiRequests: 1352,
        pageViews: 3840
      });
      
      // Generate chart data based on selected period
      const newChartData = [];
      if (chartPeriod === 'day') {
        for (let i = 0; i < 24; i += 2) {
          newChartData.push({
            label: `${i}:00`,
            value: Math.floor(Math.random() * 100)
          });
        }
      } else if (chartPeriod === 'week') {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        for (const day of days) {
          newChartData.push({
            label: day,
            value: Math.floor(Math.random() * 100)
          });
        }
      } else if (chartPeriod === 'month') {
        for (let i = 1; i <= 30; i += 3) {
          newChartData.push({
            label: `${i}`,
            value: Math.floor(Math.random() * 100)
          });
        }
      } else {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        for (const month of months) {
          newChartData.push({
            label: month,
            value: Math.floor(Math.random() * 100)
          });
        }
      }
      setChartData(newChartData);
      
      // Mock activity data
      setActivities([
        {
          id: '1',
          type: 'create',
          user: {
            name: 'John Smith',
            avatar: null
          },
          item: {
            name: 'Blog Post',
            type: 'content type'
          },
          timestamp: new Date(Date.now() - 15 * 60000).toISOString() // 15 minutes ago
        },
        {
          id: '2',
          type: 'update',
          user: {
            name: 'Alice Johnson',
            avatar: null
          },
          item: {
            name: 'Summer Sale',
            type: 'entry'
          },
          timestamp: new Date(Date.now() - 2 * 3600000).toISOString() // 2 hours ago
        },
        {
          id: '3',
          type: 'publish',
          user: {
            name: 'Michael Brown',
            avatar: null
          },
          item: {
            name: 'New Product Launch',
            type: 'entry'
          },
          timestamp: new Date(Date.now() - 5 * 3600000).toISOString() // 5 hours ago
        },
        {
          id: '4',
          type: 'delete',
          user: {
            name: 'Sarah Davis',
            avatar: null
          },
          item: {
            name: 'Old Banner',
            type: 'media'
          },
          timestamp: new Date(Date.now() - 24 * 3600000).toISOString() // 1 day ago
        }
      ]);
      
      setLoading(false);
    }, 800);
  }, [chartPeriod]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-neutral-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-neutral-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-neutral-800">Dashboard</h1>
            <p className="mt-1 text-neutral-500">Welcome to your CMS dashboard</p>
          </div>
          <div className="hidden md:block">
            <span className="text-sm text-neutral-500 mr-2">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-6">
        <StatCard
          title="Content Types"
          value={stats.contentTypes}
          icon={<Database size={24} />}
          color="blue"
        />
        <StatCard
          title="Content Entries"
          value={stats.contentEntries}
          icon={<FileText size={24} />}
          trend={{ value: 12, isPositive: true }}
          color="green"
        />
        <StatCard
          title="Media Assets"
          value={stats.mediaAssets}
          icon={<Image size={24} />}
          trend={{ value: 8, isPositive: true }}
          color="purple"
        />
        <StatCard
          title="API Requests"
          value={stats.apiRequests}
          icon={<Activity size={24} />}
          description="Last 30 days"
          trend={{ value: 5, isPositive: true }}
          color="amber"
        />
      </div>

      {/* Activity Charts & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <Card className="lg:col-span-2 overflow-hidden border border-neutral-200 shadow-sm rounded-lg">
          <div className="p-5 bg-white">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-neutral-800 flex items-center">
                <BarChart3 className="mr-2 text-primary" size={20} />
                Content Activity
              </h2>
            </div>
            <ActivityChart
              data={chartData}
              period={chartPeriod}
              onPeriodChange={setChartPeriod}
            />
          </div>
        </Card>

        <Card className="overflow-hidden border border-neutral-200 shadow-sm rounded-lg">
          <div className="p-5 bg-white">
            <RecentActivity 
              activities={activities} 
              onViewAll={() => console.log('View all activities')}
            />
          </div>
        </Card>
      </div>

      {/* Quick Actions & System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="overflow-hidden border border-neutral-200 shadow-sm rounded-lg">
          <div className="p-5 bg-white">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-bold text-neutral-800 flex items-center">
                <Lightbulb className="mr-2 text-warning" size={20} />
                Quick Actions
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button 
                className="h-auto py-3 bg-primary hover:bg-primary-dark border-0 flex flex-col items-center justify-center rounded-lg shadow-sm"
              >
                <Database className="mb-1 text-white opacity-90" size={18} />
                <span className="text-sm">Create Content Type</span>
              </Button>
              <Button 
                className="h-auto py-3 bg-success hover:bg-success/90 border-0 flex flex-col items-center justify-center rounded-lg shadow-sm"
              >
                <FileText className="mb-1 text-white opacity-90" size={18} />
                <span className="text-sm">Add Content Entry</span>
              </Button>
              <Button 
                className="h-auto py-3 bg-purple-600 hover:bg-purple-700 border-0 flex flex-col items-center justify-center rounded-lg shadow-sm"
              >
                <CloudUpload className="mb-1 text-white opacity-90" size={18} />
                <span className="text-sm">Upload Media</span>
              </Button>
              <Button 
                className="h-auto py-3 bg-warning hover:bg-warning/90 border-0 flex flex-col items-center justify-center rounded-lg shadow-sm"
              >
                <Settings className="mb-1 text-white opacity-90" size={18} />
                <span className="text-sm">Configure Settings</span>
              </Button>
            </div>
          </div>
        </Card>
        
        <Card className="overflow-hidden border border-neutral-200 shadow-sm rounded-lg">
          <div className="p-5 bg-white">
            <h2 className="text-lg font-bold mb-5 text-neutral-800 flex items-center">
              <Activity className="mr-2 text-success" size={20} />
              System Status
            </h2>
            <div className="space-y-5">
              <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium">API Server</span>
                <span className="px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full shadow-sm">
                  Operational
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium">Media Storage</span>
                <span className="px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full shadow-sm">
                  Operational
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium">Database</span>
                <span className="px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full shadow-sm">
                  Operational
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-neutral-50 rounded-lg">
                <span className="font-medium">Cache Server</span>
                <span className="px-3 py-1 bg-warning/10 text-warning text-xs font-medium rounded-full shadow-sm">
                  Degraded Performance
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
