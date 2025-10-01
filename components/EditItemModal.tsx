import React, { useState, useEffect } from 'react';
import { InventoryItem } from '../types';

interface EditItemModalProps {
  item: InventoryItem | 'new' | null;
  onClose: () => void;
  onSave: (itemData: {id?: string, name: string, imageUrl: string}) => void;
}

const EditItemModal: React.FC<EditItemModalProps> = ({ item, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const isNewItem = item === 'new';

  useEffect(() => {
    if (item && item !== 'new') {
      setName(item.name);
      setImageUrl(item.imageUrl);
    } else {
      setName('');
      setImageUrl('');
    }
  }, [item]);

  if (!item) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() === '') {
      alert('Item name cannot be empty.');
      return;
    }

    if (isNewItem) {
        onSave({
            name: name.trim(),
            imageUrl: imageUrl.trim() !== '' ? imageUrl.trim() : `https://picsum.photos/seed/${Date.now()}/40/40`,
        });
    } else {
        onSave({
            id: (item as InventoryItem).id,
            name: name.trim(),
            imageUrl: imageUrl.trim(),
        });
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-item-modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-xl p-6 m-4 max-w-lg w-full relative transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="edit-item-modal-title" className="text-xl font-bold text-slate-800 mb-6">
          {isNewItem ? 'Add New Item' : 'Edit Item'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="item-name" className="block text-sm font-medium text-slate-700">
                Item Name
              </label>
              <input
                type="text"
                id="item-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="item-image-url" className="block text-sm font-medium text-slate-700">
                Image URL
              </label>
              <input
                type="text"
                id="item-image-url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/image.png"
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              />
               {isNewItem && <p className="mt-1 text-xs text-slate-500">Leave blank for a random placeholder image.</p>}
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg font-semibold hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-opacity-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditItemModal;