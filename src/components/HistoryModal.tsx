import React from 'react';
import { X, Trash2 } from 'lucide-react';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: string[];
  onClearHistory: () => void;
}

export default function HistoryModal({ isOpen, onClose, history, onClearHistory }: HistoryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-stone-900">Reading History</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 p-1 rounded-full hover:bg-stone-100">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          {history.length === 0 ? (
            <div className="text-center py-8 text-stone-500">
              <p>You haven't read any articles yet.</p>
              <p className="text-sm mt-1">Read articles to improve your AI personalization.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-stone-500">{history.length} articles read recently</span>
                <button 
                  onClick={onClearHistory}
                  className="text-xs flex items-center text-red-600 hover:text-red-700 font-medium"
                >
                  <Trash2 size={14} className="mr-1" /> Clear History
                </button>
              </div>
              <ul className="space-y-3">
                {history.map((item, index) => (
                  <li key={index} className="text-sm text-stone-700 bg-stone-50 px-4 py-3 rounded-lg border border-stone-100">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <div className="px-6 py-4 border-t border-stone-100 bg-stone-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
