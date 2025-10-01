import React, { useState, useRef, useEffect, useMemo } from 'react';
import { InventoryItem } from '../types';

interface InventoryRowProps {
  item: InventoryItem;
  locations: string[];
  onUpdateStock: (itemId: string, location: string, newStock: number) => void;
  onShowQR: (item: InventoryItem) => void;
  onEditItem: (item: InventoryItem) => void;
}

interface EditableCellProps {
  initialValue: number;
  onSave: (newValue: number) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({ initialValue, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    const numericValue = parseInt(value.toString(), 10);
    if (!isNaN(numericValue) && numericValue !== initialValue) {
      onSave(numericValue);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setValue(initialValue);
      setIsEditing(false);
    }
  };
  
  const getStockIndicatorClass = (stock: number): string => {
    if (stock < 10) return 'bg-red-500';
    if (stock < 50) return 'bg-yellow-400';
    return 'bg-green-500';
  };

  const lowStockClass = value < 10 ? 'text-red-600 font-bold' : '';

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="number"
        value={value}
        onChange={(e) => setValue(parseInt(e.target.value, 10) || 0)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className="w-20 rounded-md border-slate-300 shadow-sm text-center focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
      />
    );
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className="cursor-pointer w-20 py-2 px-1 rounded-md transition-colors hover:bg-slate-100 flex items-center justify-center gap-2"
      aria-label={`Current stock: ${value}. Click to edit.`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${getStockIndicatorClass(value)}`}
        role="presentation"
        aria-hidden="true"
      />
      <span className={lowStockClass}>{value}</span>
    </div>
  );
};

const QRIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <line x1="17" y1="17" x2="21" y2="17" />
        <line x1="14" y1="21" x2="21" y2="21" />
        <line x1="17" y1="14" x2="17" y2="21" />
    </svg>
);

const EditIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
    </svg>
);


const InventoryRow: React.FC<InventoryRowProps> = ({ item, locations, onUpdateStock, onShowQR, onEditItem }) => {
  const totalStock = useMemo(() => {
    return Object.values(item.locations).reduce((sum, stock) => sum + stock, 0);
  }, [item.locations]);

  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 sm:pl-6">
        {item.name}
      </td>
      <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
        <div className="flex justify-center">
            <img className="h-10 w-10 rounded-full object-cover" src={item.imageUrl} alt={item.name} />
        </div>
      </td>
      {locations.map(location => (
        <td key={location} className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
          <div className="flex justify-center">
             <EditableCell 
                initialValue={item.locations[location] || 0}
                onSave={(newValue) => onUpdateStock(item.id, location, newValue)}
             />
          </div>
        </td>
      ))}
      <td className="whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-semibold text-slate-700 sm:pr-6">
        {totalStock}
      </td>
       <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
        <div className="flex justify-center items-center gap-2">
           <button
            onClick={() => onEditItem(item)}
            className="p-1 rounded-md text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
            aria-label={`Edit item ${item.name}`}
          >
            <EditIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => onShowQR(item)}
            className="p-1 rounded-md text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
            aria-label={`Generate QR code for ${item.name}`}
          >
            <QRIcon className="h-5 w-5" />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default InventoryRow;