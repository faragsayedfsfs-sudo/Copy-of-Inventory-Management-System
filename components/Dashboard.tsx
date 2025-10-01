import React, { useMemo } from 'react';
import { InventoryItem } from '../types';
import DashboardCard from './DashboardCard';
import { LOW_STOCK_THRESHOLD } from '../constants';

// SVG Icons
const BoxIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const PackageIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const AlertTriangleIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
const ArchiveXIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white"><rect width="20" height="5" x="2" y="3" rx="1"></rect><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"></path><path d="m9.5 17 5-5"></path><path d="m9.5 12 5 5"></path></svg>;

interface DashboardProps {
  inventory: InventoryItem[];
}

const Dashboard: React.FC<DashboardProps> = ({ inventory }) => {
  const stats = useMemo(() => {
    let totalStock = 0;
    let lowStockItems = 0;
    let outOfStockItems = 0;

    inventory.forEach(item => {
      const itemTotalStock = Object.values(item.locations).reduce((sum, stock) => sum + stock, 0);
      totalStock += itemTotalStock;

      if (itemTotalStock > 0 && itemTotalStock < LOW_STOCK_THRESHOLD) {
        lowStockItems++;
      }
      if (itemTotalStock === 0) {
        outOfStockItems++;
      }
    });

    return {
      totalItems: inventory.length,
      totalStock: totalStock,
      lowStockItems: lowStockItems,
      outOfStockItems: outOfStockItems,
    };
  }, [inventory]);

  return (
    <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <DashboardCard 
        title="Total Items" 
        value={stats.totalItems} 
        icon={<PackageIcon />}
        colorClass="bg-blue-500"
      />
      <DashboardCard 
        title="Total Stock" 
        value={stats.totalStock.toLocaleString()} 
        icon={<BoxIcon />}
        colorClass="bg-green-500"
      />
      <DashboardCard 
        title="Low Stock Items" 
        value={stats.lowStockItems} 
        icon={<AlertTriangleIcon />}
        colorClass="bg-yellow-500"
      />
      <DashboardCard 
        title="Out of Stock Items" 
        value={stats.outOfStockItems} 
        icon={<ArchiveXIcon />}
        colorClass="bg-red-500"
      />
    </div>
  );
};

export default Dashboard;