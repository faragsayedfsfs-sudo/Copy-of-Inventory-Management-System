import React from 'react';
import { InventoryItem } from '../types';
import InventoryRow from './InventoryRow';

interface InventoryTableProps {
  items: InventoryItem[];
  locations: string[];
  onUpdateStock: (itemId: string, location: string, newStock: number) => void;
  onShowQR: (item: InventoryItem) => void;
  onEditItem: (item: InventoryItem) => void;
}

const InventoryTable: React.FC<InventoryTableProps> = ({ items, locations, onUpdateStock, onShowQR, onEditItem }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 sm:pl-6 w-2/5">
              Item Name
            </th>
            <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-slate-900 w-1/12">
              Picture
            </th>
            {locations.map(location => (
              <th key={location} scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-slate-900">
                {location}
              </th>
            ))}
            <th scope="col" className="py-3.5 pl-3 pr-4 text-right text-sm font-semibold text-slate-900 sm:pr-6">
              Total
            </th>
             <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-slate-900">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {items.length > 0 ? (
            items.map(item => (
              <InventoryRow
                key={item.id}
                item={item}
                locations={locations}
                onUpdateStock={onUpdateStock}
                onShowQR={onShowQR}
                onEditItem={onEditItem}
              />
            ))
          ) : (
            <tr>
              <td colSpan={locations.length + 4} className="text-center py-10 text-slate-500">
                No items found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;