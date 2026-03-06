import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import clsx from 'clsx';

interface Option {
  id: string;
  label: string;
}

interface MultiSelectProps {
  options: Option[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  icon?: ReactNode;
  placeholder?: string;
  allLabel?: string;
}

export default function MultiSelect({
  options,
  selectedIds,
  onChange,
  icon,
  placeholder = '請選擇',
  allLabel = '全部'
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = (id: string) => {
    if (id === 'all') {
      onChange(['all']);
      return;
    }

    let newSelected = selectedIds.filter(v => v !== 'all');
    if (newSelected.includes(id)) {
      newSelected = newSelected.filter(v => v !== id);
    } else {
      newSelected.push(id);
    }

    if (newSelected.length === 0 || newSelected.length === options.filter(o => o.id !== 'all').length) {
      onChange(['all']);
    } else {
      onChange(newSelected);
    }
  };

  const displayValue = selectedIds.includes('all') 
    ? allLabel 
    : selectedIds.map(id => options.find(o => o.id === id)?.label).filter(Boolean).join(', ');

  return (
    <div className="relative min-w-[140px]" ref={dropdownRef}>
      <div 
        className="w-full flex items-center bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-300 text-sm rounded-lg pl-9 pr-8 py-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          {icon}
        </div>
        <div className="truncate flex-1">{displayValue || placeholder}</div>
        <ChevronDown className={clsx("absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none transition-transform", isOpen && "rotate-180")} size={14} />
      </div>

      {isOpen && (
        <div className="absolute z-50 top-full left-0 mt-1 w-full min-w-[160px] bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {options.map(option => {
            const isSelected = selectedIds.includes('all') && option.id === 'all' || selectedIds.includes(option.id);
            return (
              <div 
                key={option.id}
                className="flex items-center px-3 py-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-navy-700 text-sm text-slate-700 dark:text-slate-300"
                onClick={() => handleToggle(option.id)}
              >
                <div className={clsx(
                  "w-4 h-4 rounded border mr-2 flex items-center justify-center",
                  isSelected ? "bg-teal-500 border-teal-500 text-white" : "border-slate-300 dark:border-navy-600"
                )}>
                  {isSelected && <Check size={12} />}
                </div>
                {option.label}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
