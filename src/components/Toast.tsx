import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Toast: React.FC = () => {
  const { toast } = useShop();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full animate-bounce-subtle pointer-events-none">
      <div
        className={`p-4 rounded-2xl shadow-2xl border flex items-center gap-3 backdrop-blur-md ${
          toast.type === 'error'
            ? 'bg-[#8B1E2B] text-white border-red-400'
            : toast.type === 'info'
            ? 'bg-[#141414] text-[#E8DFD5] border-[#3E3A35]'
            : 'bg-[#141414] text-white border-[#C5A059]'
        }`}
      >
        {toast.type === 'error' ? (
          <AlertCircle className="w-5 h-5 text-red-200 shrink-0" />
        ) : toast.type === 'info' ? (
          <Info className="w-5 h-5 text-[#C5A059] shrink-0" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0" />
        )}

        <p className="text-xs sm:text-sm font-medium leading-snug">
          {toast.message}
        </p>
      </div>
    </div>
  );
};
