import React, { useMemo } from 'react';
import { InventoryItem } from '../types';

interface ReportTableProps {
  title: string;
  items: InventoryItem[];
}

const ReportTable: React.FC<ReportTableProps> = ({ title, items }) => {
  return (
    <div className="bg-slate-50 p-4 rounded-lg">
      <h3 className="text-lg font-bold text-slate-800 mb-4 px-2">{title}</h3>
      <div className="overflow-y-auto max-h-64">
        {items.length > 0 ? (
          <table className="min-w-full">
            <tbody className="divide-y divide-slate-200">
              {items.map(item => {
                 const totalStock = Object.values(item.locations).reduce((sum, stock) => sum + stock, 0);
                 return (
                    <tr key={item.id}>
                      <td className="p-2 flex items-center gap-3">
                        <img className="h-8 w-8 rounded-full object-cover" src={item.imageUrl} alt={item.name} />
                        <span className="text-sm font-medium text-slate-700">{item.name}</span>
                      </td>
                      <td className="p-2 text-right">
                        <span className="text-sm font-bold text-slate-800">{totalStock}</span>
                        <span className="text-xs text-slate-500"> units</span>
                      </td>
                    </tr>
                 )
              })}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-sm text-slate-500 py-4">No items to display.</p>
        )}
      </div>
    </div>
  );
};

export default ReportTable;
