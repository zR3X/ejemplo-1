import { useState } from 'react';
import Navbar from './components/Navbar';
import StatsCard from './components/StatsCard';
import RecentActivity from './components/RecentActivity';
import ChartCard from './components/ChartCard';
import { TrendingUp, Users, DollarSign, ShoppingCart } from 'lucide-react';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,231',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'blue'
    },
    {
      title: 'Active Users',
      value: '2,847',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Total Orders',
      value: '1,293',
      change: '-3.1%',
      trend: 'down',
      icon: ShoppingCart,
      color: 'orange'
    },
    {
      title: 'Growth Rate',
      value: '24.5%',
      change: '+4.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'cyan'
    }
  ];

  const recentActivities = [
    { id: 1, user: 'Sarah Chen', action: 'completed purchase', amount: '$234.00', time: '2 min ago' },
    { id: 2, user: 'Marcus Johnson', action: 'created account', amount: null, time: '15 min ago' },
    { id: 3, user: 'Emma Wilson', action: 'completed purchase', amount: '$892.00', time: '1 hour ago' },
    { id: 4, user: 'James Liu', action: 'updated profile', amount: null, time: '2 hours ago' },
    { id: 5, user: 'Olivia Martinez', action: 'completed purchase', amount: '$156.00', time: '3 hours ago' }
  ];

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    revenue: [12000, 19000, 15000, 25000, 22000, 30000],
    users: [450, 680, 590, 820, 750, 950]
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChartCard data={chartData} />
          </div>

          <div>
            <RecentActivity activities={recentActivities} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
