import React, { useMemo } from 'react';
import { InventoryItem } from '../types';
import StockByLocationChart from './StockByLocationChart';
import ReportTable from './ReportTable';
import { LOW_STOCK_THRESHOLD } from '../constants';

interface ReportProps {
  inventory: InventoryItem[];
  locations: string[];
  onPrint: () => void;
  isPrinting?: boolean;
}

const PrintIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
);


const Report: React.FC<ReportProps> = ({ inventory, locations, onPrint, isPrinting = false }) => {
  const { lowStockItems, outOfStockItems } = useMemo(() => {
    const lowStock: InventoryItem[] = [];
    const outOfStock: InventoryItem[] = [];

    inventory.forEach(item => {
      const totalStock = Object.values(item.locations).reduce((sum, stock) => sum + stock, 0);
      if (totalStock === 0) {
        outOfStock.push(item);
      } else if (totalStock < LOW_STOCK_THRESHOLD) {
        lowStock.push(item);
      }
    });

    return { lowStockItems: lowStock, outOfStockItems: outOfStock };
  }, [inventory]);

  return (
    <div className="p-6 md:p-8">
      {!isPrinting && (
        <div className="flex justify-end mb-6 no-print">
          <button
            onClick={onPrint}
            className="flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-opacity-50 transition-colors"
          >
            <PrintIcon className="h-4 w-4" />
            Print Report
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-50 p-6 rounded-lg">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Stock by Location</h3>
          <StockByLocationChart inventory={inventory} locations={locations} />
        </div>
        <div className="space-y-8">
          <ReportTable title="Low Stock Items" items={lowStockItems} />
          <ReportTable title="Out of Stock Items" items={outOfStockItems} />
        </div>
      </div>
    </div>
  );
};

export default Report;