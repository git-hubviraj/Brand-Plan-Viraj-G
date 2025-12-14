import React from 'react';
import { Icons } from './Icons';

interface InputSectionProps {
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  isComplete?: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ 
  title, 
  icon, 
  isOpen, 
  onToggle, 
  children,
  isComplete 
}) => {
  return (
    <div className={`border rounded-xl mb-4 overflow-hidden transition-all duration-300 ${isOpen ? 'border-teal-500 shadow-md bg-white' : 'border-slate-200 bg-slate-50'}`}>
      <button 
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isOpen ? 'bg-teal-100 text-teal-700' : 'bg-slate-200 text-slate-500'}`}>
            {icon}
          </div>
          <div className="text-left">
            <h3 className={`font-semibold ${isOpen ? 'text-slate-900' : 'text-slate-600'}`}>{title}</h3>
            {!isOpen && isComplete && <span className="text-xs text-teal-600 font-medium">Completed</span>}
          </div>
        </div>
        {isOpen ? <Icons.ChevronUp className="w-5 h-5 text-slate-400" /> : <Icons.ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>
      
      {isOpen && (
        <div className="p-4 pt-0 border-t border-slate-100 animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
};
