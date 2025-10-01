import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { InventoryItem } from './types';
import { INITIAL_INVENTORY_DATA, LOCATIONS, LOW_STOCK_THRESHOLD } from './constants';
import InventoryTable from './components/InventoryTable';
import Header from './components/Header';
import SearchInput from './components/SearchInput';
import Dashboard from './components/Dashboard';
import Report from './components/Report';
import FilterControls from './components/FilterControls';
import QRCodeModal from './components/QRCodeModal';
import EditItemModal from './components/EditItemModal';

type View = 'inventory' | 'report';

const App: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY_DATA);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeView, setActiveView] = useState<View>('inventory');
  
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [stockStatusFilter, setStockStatusFilter] = useState<string>('All');
  const [qrModalItem, setQrModalItem] = useState<InventoryItem | null>(null);
  const [editingItem, setEditingItem] = useState<InventoryItem | 'new' | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);

  const filteredInventory = useMemo(() => {
    let filtered = inventory.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (locationFilter !== 'All') {
        filtered = filtered.filter(item => (item.locations[locationFilter] || 0) > 0);
    }
    
    if (stockStatusFilter !== 'All') {
        filtered = filtered.filter(item => {
            const totalStock = Object.values(item.locations).reduce((sum, stock) => sum + stock, 0);
            switch (stockStatusFilter) {
                case 'In Stock':
                    return totalStock >= LOW_STOCK_THRESHOLD;
                case 'Low Stock':
                    return totalStock > 0 && totalStock < LOW_STOCK_THRESHOLD;
                case 'Out of Stock':
                    return totalStock === 0;
                default:
                    return true;
            }
        });
    }

    return filtered;
  }, [inventory, searchTerm, locationFilter, stockStatusFilter]);

  const handleUpdateStock = useCallback((itemId: string, location: string, newStock: number) => {
    setInventory(prevInventory =>
      prevInventory.map(item => {
        if (item.id === itemId) {
          const updatedLocations = { ...item.locations, [location]: newStock };
          return { ...item, locations: updatedLocations };
        }
        return item;
      })
    );
  }, []);
  
  const handleSaveItem = useCallback((itemData: {id?: string, name: string, imageUrl: string}) => {
    if (itemData.id) { // Editing
      setInventory(prev =>
        prev.map(item =>
          item.id === itemData.id
            ? { ...item, name: itemData.name, imageUrl: itemData.imageUrl }
            : item
        )
      );
    } else { // Adding
      const newItem: InventoryItem = {
        id: `item-${Date.now()}`,
        name: itemData.name,
        imageUrl: itemData.imageUrl,
        locations: LOCATIONS.reduce((acc, loc) => {
          acc[loc] = 0;
          return acc;
        }, {} as Record<string, number>),
      };
      setInventory(prev => [newItem, ...prev]);
    }
    setEditingItem(null);
  }, []);

  const handleAddItem = useCallback(() => {
    setEditingItem('new');
  }, []);

  const handleEditItem = useCallback((item: InventoryItem) => {
    setEditingItem(item);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setEditingItem(null);
  }, []);

  const handleShowQR = useCallback((item: InventoryItem) => {
    setQrModalItem(item);
  }, []);

  const handleCloseQR = useCallback(() => {
    setQrModalItem(null);
  }, []);

  const handlePrintReport = useCallback(() => {
    setIsPrinting(true);
  }, []);

  useEffect(() => {
    if (isPrinting) {
      const handleAfterPrint = () => {
        setIsPrinting(false);
      };

      window.addEventListener('afterprint', handleAfterPrint);
      // Timeout ensures the DOM updates to the print view before the print dialog opens
      const printTimeout = setTimeout(() => {
        window.print();
      }, 100);

      return () => {
        window.removeEventListener('afterprint', handleAfterPrint);
        clearTimeout(printTimeout);
      };
    }
  }, [isPrinting]);
  
  const TabButton: React.FC<{view: View, label: string}> = ({ view, label }) => (
    <button
      onClick={() => setActiveView(view)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        activeView === view
          ? 'bg-blue-600 text-white'
          : 'text-slate-600 hover:bg-slate-200'
      }`}
    >
      {label}
    </button>
  );

  if (isPrinting) {
    return (
      <div className="bg-white">
        <main className="container mx-auto p-4 md:p-8">
            <div className="bg-white rounded-xl overflow-hidden printable-area">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-2xl font-bold text-slate-700">Inventory Report</h2>
                <p className="text-sm text-slate-500 mt-1">An overview of your current inventory status.</p>
              </div>
              <Report inventory={inventory} locations={LOCATIONS} onPrint={() => {}} isPrinting={true} />
            </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="no-print">
            <Dashboard inventory={inventory} />
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden printable-area">
          <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
                <h2 className="text-2xl font-bold text-slate-700">
                    {activeView === 'inventory' ? 'Stock Levels' : 'Inventory Report'}
                </h2>
                 <p className="text-sm text-slate-500 mt-1">
                    {activeView === 'inventory' ? 'Manage item stock across all locations.' : 'An overview of your current inventory status.'}
                 </p>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto no-print">
               <div className="p-1 bg-slate-100 rounded-lg flex items-center gap-1">
                 <TabButton view="inventory" label="Inventory" />
                 <TabButton view="report" label="Reports" />
               </div>
            </div>
          </div>

          {activeView === 'inventory' && (
            <>
              <div className="p-6 border-b border-slate-200 flex flex-col gap-4 no-print">
                <div className="flex flex-col md:flex-row items-center gap-4">
                    <SearchInput value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <button 
                        onClick={handleAddItem}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors whitespace-nowrap w-full md:w-auto">
                        Add Item
                    </button>
                </div>
                <FilterControls 
                    locations={LOCATIONS}
                    locationFilter={locationFilter}
                    onLocationChange={setLocationFilter}
                    stockStatusFilter={stockStatusFilter}
                    onStockStatusChange={setStockStatusFilter}
                />
              </div>
              <InventoryTable
                items={filteredInventory}
                locations={LOCATIONS}
                onUpdateStock={handleUpdateStock}
                onShowQR={handleShowQR}
                onEditItem={handleEditItem}
              />
            </>
          )}

          {activeView === 'report' && (
            <Report inventory={inventory} locations={LOCATIONS} onPrint={handlePrintReport} />
          )}

        </div>
      </main>
      <QRCodeModal item={qrModalItem} onClose={handleCloseQR} />
      <EditItemModal 
        item={editingItem}
        onClose={handleCloseEditModal}
        onSave={handleSaveItem}
      />
    </div>
  );
};

export default App;