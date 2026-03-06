import { Filter, ChevronDown, Calendar, FileText, Building2, Layers, GitBranch } from 'lucide-react';
import clsx from 'clsx';
import { useState } from 'react';
import MultiSelect from './MultiSelect';

interface FilterBarProps {
  selectedDoc: string[];
  onDocChange: (doc: string[]) => void;
  selectedDept: string[];
  onDeptChange: (dept: string[]) => void;
  selectedDocCategory: string[];
  onDocCategoryChange: (category: string[]) => void;
  selectedProcessType: string[];
  onProcessTypeChange: (type: string[]) => void;
  dateRange: {start: string, end: string};
  onDateRangeChange: (range: {start: string, end: string}) => void;
  compact?: boolean;
}

const DOC_CATEGORIES = [
  { id: 'all', label: '所有類別' },
  { id: 'hr', label: '人事類' },
  { id: 'finance', label: '財務類' },
  { id: 'business', label: '業務類' },
  { id: 'admin', label: '行政類' },
];

const PROCESS_TYPES = [
  { id: 'all', label: '所有流程' },
  { id: 'general', label: '一般簽核' },
  { id: 'urgent', label: '緊急簽核' },
  { id: 'countersign', label: '會簽流程' },
  { id: 'notify', label: '報備流程' },
];

const DOC_TYPES = [
  { id: 'all', label: '所有單據' },
  { id: 'purchase', label: '採購單' },
  { id: 'sales', label: '銷售單' },
  { id: 'leave', label: '請假單' },
  { id: 'expense', label: '報銷單' },
  { id: 'contract', label: '合約' },
  { id: 'recruit', label: '招聘申請' },
];

const DEPARTMENTS = [
  { id: 'all', label: '所有部門' },
  { id: 'sales_dept', label: '業務部' },
  { id: 'finance_dept', label: '財務部' },
  { id: 'prod_dept', label: '生產部' },
  { id: 'hr_dept', label: '人資部' },
  { id: 'rd_dept', label: '研發部' },
  { id: 'gm_office', label: '總經理室' },
];

export default function FilterBar({
  selectedDoc,
  onDocChange,
  selectedDept,
  onDeptChange,
  selectedDocCategory,
  onDocCategoryChange,
  selectedProcessType,
  onProcessTypeChange,
  dateRange,
  onDateRangeChange,
  compact = false
}: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const setQuickDate = (type: string) => {
    const today = new Date();
    let start = new Date();
    let end = new Date();

    if (type === 'thisMonth') {
      start = new Date(today.getFullYear(), today.getMonth(), 1);
      end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    } else if (type === 'lastMonth') {
      start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      end = new Date(today.getFullYear(), today.getMonth(), 0);
    } else if (type === 'thisQuarter') {
      const quarter = Math.floor(today.getMonth() / 3);
      start = new Date(today.getFullYear(), quarter * 3, 1);
      end = new Date(today.getFullYear(), quarter * 3 + 3, 0);
    } else if (type === 'lastQuarter') {
      const quarter = Math.floor(today.getMonth() / 3) - 1;
      start = new Date(today.getFullYear(), quarter * 3, 1);
      end = new Date(today.getFullYear(), quarter * 3 + 3, 0);
    }

    const formatDate = (date: Date) => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    };

    onDateRangeChange({
      start: formatDate(start),
      end: formatDate(end)
    });
  };

  return (
    <div className={clsx(
      "transition-colors duration-300",
      compact ? "" : "bg-white dark:bg-navy-800 border-b border-slate-200 dark:border-navy-700 shadow-sm"
    )}>
      <div className={clsx("mx-auto", compact ? "" : "max-w-7xl px-4 py-3")}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Mobile Toggle */}
          <div 
            className={clsx(
              "flex items-center justify-between md:hidden cursor-pointer",
              compact ? "gap-2" : "w-full"
            )}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
              <Filter size={18} />
              {!compact && <span>篩選條件</span>}
            </div>
            <ChevronDown 
              size={16} 
              className={clsx("text-slate-400 transition-transform", isExpanded ? "rotate-180" : "")} 
            />
          </div>

          {/* Filters Container */}
          <div className={clsx(
            "gap-3 w-full md:w-auto",
            compact && isExpanded ? "absolute top-full left-0 right-0 bg-white dark:bg-navy-900 p-4 border-b border-slate-200 dark:border-navy-800 shadow-lg z-50 flex flex-col" : "",
            !compact && isExpanded ? "flex flex-col" : "",
            !isExpanded ? "hidden md:flex md:flex-row md:items-center flex-wrap" : "flex"
          )}>
            
            <MultiSelect 
              options={DOC_CATEGORIES}
              selectedIds={selectedDocCategory}
              onChange={onDocCategoryChange}
              icon={<Layers size={14} />}
            />

            <MultiSelect 
              options={DOC_TYPES}
              selectedIds={selectedDoc}
              onChange={onDocChange}
              icon={<FileText size={14} />}
            />

            <MultiSelect 
              options={PROCESS_TYPES}
              selectedIds={selectedProcessType}
              onChange={onProcessTypeChange}
              icon={<GitBranch size={14} />}
            />

            <MultiSelect 
              options={DEPARTMENTS}
              selectedIds={selectedDept}
              onChange={onDeptChange}
              icon={<Building2 size={14} />}
            />

            {/* Divider (Desktop) */}
            <div className="hidden md:block w-px h-6 bg-slate-200 dark:bg-navy-700 mx-1"></div>

            {/* Date Range Picker */}
            <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-lg px-3 py-1.5">
                <Calendar size={14} className="text-slate-400" />
                <input 
                  type="date" 
                  className="bg-transparent text-sm text-slate-700 dark:text-slate-300 outline-none"
                  value={dateRange.start}
                  onChange={(e) => onDateRangeChange({...dateRange, start: e.target.value})}
                />
                <span className="text-slate-400">-</span>
                <input 
                  type="date" 
                  className="bg-transparent text-sm text-slate-700 dark:text-slate-300 outline-none"
                  value={dateRange.end}
                  onChange={(e) => onDateRangeChange({...dateRange, end: e.target.value})}
                />
              </div>
              
              <div className="flex gap-1">
                <button onClick={() => setQuickDate('thisMonth')} className="px-2 py-1 text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 rounded hover:bg-slate-200 dark:hover:bg-navy-700 transition-colors">本月</button>
                <button onClick={() => setQuickDate('lastMonth')} className="px-2 py-1 text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 rounded hover:bg-slate-200 dark:hover:bg-navy-700 transition-colors">上月</button>
                <button onClick={() => setQuickDate('thisQuarter')} className="px-2 py-1 text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 rounded hover:bg-slate-200 dark:hover:bg-navy-700 transition-colors">本季</button>
                <button onClick={() => setQuickDate('lastQuarter')} className="px-2 py-1 text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 rounded hover:bg-slate-200 dark:hover:bg-navy-700 transition-colors">上季</button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
