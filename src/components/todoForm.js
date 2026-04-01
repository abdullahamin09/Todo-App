import { Check, X } from "lucide-react";

export default function TodoForm({ onConfirm, onCancel }) {
  return (
    <div className="bg-[#F9FAFF] p-4 border-b border-[#F2F4FF] flex items-center gap-3">
      <div className="flex-1 relative">
        <input 
          type="text" 
          placeholder="What need to be done?"
          className="w-full bg-white border border-[#3A4374]/20 rounded-lg px-4 py-3 text-[#3A4374] placeholder-[#647196]/50 focus:ring-1 focus:ring-[#4661E6] outline-none transition-all"
        />
      </div>
      
      {/* Confirm Button */}
      <button 
        onClick={onConfirm}
        className="bg-[#4CAF50] hover:bg-[#43A047] text-white w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
        aria-label="Confirm"
      >
       <span className="text-xl leading-none"><Check /></span>
      </button>

      {/* Cancel Button */}
      <button 
        onClick={onCancel}
        className="bg-[#373F68] hover:bg-[#1B2333] text-white w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
        aria-label="Cancel"
      >
        <span className="text-xl leading-none"><X /></span>
      </button>
    </div>
  );
};