import React, { useMemo } from 'react';
import { InventoryItem } from '../types';

interface StockByLocationChartProps {
  inventory: InventoryItem[];
  locations: string[];
}

const StockByLocationChart: React.FC<StockByLocationChartProps> = ({ inventory, locations }) => {
  const { locationTotals, maxStock } = useMemo(() => {
    const totals: Record<string, number> = {};
    locations.forEach(loc => totals[loc] = 0);

    inventory.forEach(item => {
      locations.forEach(loc => {
        totals[loc] += item.locations[loc] || 0;
      });
    });

    const max = Math.max(...Object.values(totals));
    return { locationTotals: totals, maxStock: max > 0 ? max : 1 };
  }, [inventory, locations]);

  const barColors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500'
  ];

  return (
    <div className="space-y-4">
      {locations.map((location, index) => {
        const total = locationTotals[location];
        const percentage = (total / maxStock) * 100;
        return (
          <div key={location} className="flex items-center gap-4">
            <span className="w-20 text-sm font-medium text-slate-600 text-right truncate">{location}</span>
            <div className="flex-1 bg-slate-200 rounded-full h-6">
              <div
                className={`h-6 rounded-full ${barColors[index % barColors.length]} transition-all duration-500 ease-out flex items-center justify-end pr-2`}
                style={{ width: `${percentage}%` }}
              >
                 <span className="text-white text-xs font-bold">{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StockByLocationChart;
