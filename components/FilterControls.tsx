import React from 'react';

interface FilterControlsProps {
    locations: string[];
    locationFilter: string;
    onLocationChange: (value: string) => void;
    stockStatusFilter: string;
    onStockStatusChange: (value: string) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({
    locations,
    locationFilter,
    onLocationChange,
    stockStatusFilter,
    onStockStatusChange
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
        <div className="w-full md:w-1/2">
            <label htmlFor="location-filter" className="sr-only">Filter by location with stock</label>
            <select
                id="location-filter"
                value={locationFilter}
                onChange={(e) => onLocationChange(e.target.value)}
                className="block w-full rounded-md border-slate-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                aria-label="Filter by location with stock"
            >
                <option value="All">All Locations</option>
                {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                ))}
            </select>
        </div>
        <div className="w-full md:w-1/2">
            <label htmlFor="stock-status-filter" className="sr-only">Filter by stock status</label>
            <select
                id="stock-status-filter"
                value={stockStatusFilter}
                onChange={(e) => onStockStatusChange(e.target.value)}
                className="block w-full rounded-md border-slate-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                 aria-label="Filter by stock status"
            >
                <option value="All">All Stock Statuses</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
            </select>
        </div>
    </div>
  );
};

export default FilterControls;