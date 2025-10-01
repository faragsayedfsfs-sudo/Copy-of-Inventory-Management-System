import React from 'react';
import { InventoryItem } from '../types';

interface QRCodeModalProps {
  item: InventoryItem | null;
  onClose: () => void;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ item, onClose }) => {
  if (!item) {
    return null;
  }

  const qrData = JSON.stringify({ id: item.id, name: item.name });
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrData)}&size=250x250&format=svg`;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div 
        className="bg-white rounded-lg shadow-xl p-8 m-4 max-w-sm w-full text-center relative transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"
          aria-label="Close QR code modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <h2 id="qr-modal-title" className="text-xl font-bold text-slate-800 mb-4">{item.name}</h2>
        <div className="flex justify-center">
            <img src={qrCodeUrl} alt={`QR Code for ${item.name}`} width="250" height="250" />
        </div>
        <p className="text-xs text-slate-500 mt-4">Scan this code for item details.</p>
      </div>
    </div>
  );
};

export default QRCodeModal;