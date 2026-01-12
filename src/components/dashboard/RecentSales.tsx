import { FiMoreHorizontal } from 'react-icons/fi';

interface SalesData {
  product: string;
  revenue: number;
  units: number;
  trend: number;
}

interface RecentSalesProps {
  data: SalesData[];
}

export function RecentSales({ data }: RecentSalesProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Ventas Recientes</h3>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <FiMoreHorizontal className="text-gray-500" />
        </button>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex-1">
              <p className="font-medium text-gray-900 text-sm mb-1">{item.product}</p>
              <p className="text-xs text-gray-500">{item.units} unidades vendidas</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-900">${item.revenue.toLocaleString()}</p>
              <p className={`text-xs ${item.trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {item.trend >= 0 ? '+' : ''}{item.trend}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
