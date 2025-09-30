import { Activity } from 'lucide-react';

interface ActivityItem {
  id: number;
  user: string;
  action: string;
  amount: string | null;
  time: string;
}

interface RecentActivityProps {
  activities: ActivityItem[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200">
      <div className="flex items-center gap-2 mb-6">
        <Activity className="w-5 h-5 text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-slate-600">
                {activity.user.split(' ').map(n => n[0]).join('')}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-900 font-medium truncate">{activity.user}</p>
              <p className="text-sm text-slate-600">{activity.action}</p>
              <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
            </div>

            {activity.amount && (
              <span className="text-sm font-semibold text-slate-900 flex-shrink-0">
                {activity.amount}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
