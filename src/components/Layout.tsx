import { useState, ReactNode, useEffect } from 'react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import FilterBar from './FilterBar';
import { Menu } from 'lucide-react';
import clsx from 'clsx';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (id: string) => void;
  dateRange: {start: string, end: string};
  onDateRangeChange: (range: {start: string, end: string}) => void;
  selectedDoc: string[];
  onDocChange: (doc: string[]) => void;
  selectedDept: string[];
  onDeptChange: (dept: string[]) => void;
  selectedDocCategory: string[];
  onDocCategoryChange: (category: string[]) => void;
  selectedProcessType: string[];
  onProcessTypeChange: (type: string[]) => void;
}

export default function Layout({ 
  children, 
  activeTab, 
  onTabChange, 
  dateRange, 
  onDateRangeChange,
  selectedDoc,
  onDocChange,
  selectedDept,
  onDeptChange,
  selectedDocCategory,
  onDocCategoryChange,
  selectedProcessType,
  onProcessTypeChange
}: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const showFilters = activeTab === 'dashboard' || activeTab === 'ranking' || activeTab === 'approver';

  return (
    <div className="h-[100dvh] bg-slate-50 dark:bg-slate-900 flex overflow-hidden transition-colors duration-300">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={onTabChange}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      <div 
        className={clsx(
          "flex-1 flex flex-col min-w-0 transition-all duration-300",
          "ml-0" // No margin left as sidebar is now a drawer
        )}
      >
        {/* Top Header & Filter Bar Combined */}
        <header className="bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-navy-800 z-30 transition-colors duration-300 relative shrink-0">
          <div className="flex flex-row items-center justify-between px-4 h-16">
            {/* Left: Menu & Title */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800 rounded-lg transition-colors"
              >
                <Menu size={24} />
              </button>
              <h1 className="text-lg font-bold text-slate-800 dark:text-white hidden md:block">
                {activeTab === 'dashboard' && '儀表板'}
                {activeTab === 'ranking' && '排名分析'}
                {activeTab === 'revision' && '修改追蹤'}
                {activeTab === 'approver' && '簽核人分析'}
                {activeTab === 'settings' && '系統設定'}
              </h1>
            </div>
            
            {/* Right: Filter Bar (Inline on Desktop, Toggle on Mobile) */}
            {showFilters && (
               <div className="w-auto">
                 <FilterBar 
                    selectedDoc={selectedDoc}
                    onDocChange={onDocChange}
                    selectedDept={selectedDept}
                    onDeptChange={onDeptChange}
                    selectedDocCategory={selectedDocCategory}
                    onDocCategoryChange={onDocCategoryChange}
                    selectedProcessType={selectedProcessType}
                    onProcessTypeChange={onProcessTypeChange}
                    dateRange={dateRange}
                    onDateRangeChange={onDateRangeChange}
                    compact={true} 
                  />
               </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
      </div>
    </div>
  );
}
