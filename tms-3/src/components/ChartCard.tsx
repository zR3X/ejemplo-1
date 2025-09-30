import { BarChart3 } from 'lucide-react';

interface ChartData {
  labels: string[];
  revenue: number[];
  users: number[];
}

interface ChartCardProps {
  data: ChartData;
}

export default function ChartCard({ data }: ChartCardProps) {
  const maxRevenue = Math.max(...data.revenue);

  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-slate-600" />
          <h2 className="text-lg font-semibold text-slate-900">Revenue Overview</h2>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-900 rounded-full"></div>
            <span className="text-slate-600">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
            <span className="text-slate-600">Users</span>
          </div>
        </div>
      </div>

      <div className="h-64 flex items-end justify-between gap-2 sm:gap-4">
        {data.labels.map((label, index) => {
          const revenueHeight = (data.revenue[index] / maxRevenue) * 100;
          const userHeight = (data.users[index] / Math.max(...data.users)) * 100;

          return (
            <div key={label} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center gap-1 h-52">
                <div
                  className="bg-slate-900 rounded-t w-full max-w-[24px] hover:bg-slate-700 transition-colors cursor-pointer relative group"
                  style={{ height: `${revenueHeight}%` }}
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${(data.revenue[index] / 1000).toFixed(1)}k
                  </span>
                </div>
                <div
                  className="bg-slate-300 rounded-t w-full max-w-[24px] hover:bg-slate-400 transition-colors cursor-pointer relative group"
                  style={{ height: `${userHeight}%` }}
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {data.users[index]}
                  </span>
                </div>
              </div>
              <span className="text-xs sm:text-sm text-slate-600 font-medium">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
