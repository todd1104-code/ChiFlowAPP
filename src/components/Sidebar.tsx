import { 
  Activity, 
  Settings,
  Download,
  Info,
  Moon,
  Sun,
  LogOut,
  X,
  LayoutDashboard,
  Trophy,
  RotateCcw,
  UserCheck
} from 'lucide-react';
import { NavItem } from '../types';
import clsx from 'clsx';
import { downloadIcons } from '../utils/iconPackager';
import { useState, FC } from 'react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const mainNavItems: NavItem[] = [
  { id: 'dashboard', label: '儀表板', icon: 'LayoutDashboard', path: '/' },
  { id: 'ranking', label: '排名分析', icon: 'Trophy', path: '/ranking' },
  { id: 'revision', label: '修改追蹤', icon: 'RotateCcw', path: '/revision' },
  { id: 'approver', label: '簽核人分析', icon: 'UserCheck', path: '/approver' },
];

const systemNavItems: NavItem[] = [
  { id: 'settings', label: '系統設定', icon: 'Settings', path: '/settings' },
];

const NavButton: FC<{ 
  item: NavItem, 
  isActive: boolean, 
  onClick: () => void 
}> = ({ 
  item, 
  isActive, 
  onClick 
}) => {
  const Icon = {
    LayoutDashboard,
    Activity,
    Trophy,
    RotateCcw,
    UserCheck,
    Settings
  }[item.icon] || Settings;

  return (
    <button
      onClick={onClick}
      className={clsx(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative mb-1",
        isActive 
          ? "bg-teal-500/10 text-teal-400 border-l-2 border-teal-500" 
          : "text-slate-400 hover:bg-navy-800 hover:text-slate-200 border-l-2 border-transparent"
      )}
    >
      <Icon size={20} className={clsx(isActive ? "text-teal-400" : "text-slate-400 group-hover:text-slate-200")} />
      <span className={clsx("font-medium text-sm transition-opacity duration-200", isActive ? "text-teal-50" : "")}>
        {item.label}
      </span>
    </button>
  );
};

export default function Sidebar({ activeTab, onTabChange, isOpen, onClose, isDarkMode, toggleTheme }: SidebarProps) {
  const [showVersion, setShowVersion] = useState(false);

  const handleDownloadIcons = async () => {
    await downloadIcons();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Drawer */}
      <aside 
        className={clsx(
          "bg-navy-950 text-white flex flex-col h-screen fixed left-0 top-0 z-[60] shadow-2xl border-r border-navy-800 w-64 transform transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-navy-800">
          <div className="font-bold text-xl tracking-wide flex items-center gap-2 text-white">
            <div className="bg-teal-500 p-1.5 rounded-lg">
              <Activity size={18} className="text-white" />
            </div>
            <span>FlowAI</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-navy-800 rounded-md text-slate-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 overflow-y-auto custom-scrollbar flex flex-col gap-6">
          
          {/* Main Section */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-3">主要功能</h3>
            {mainNavItems.map((item) => (
              <NavButton 
                key={item.id} 
                item={item} 
                isActive={activeTab === item.id} 
                onClick={() => {
                  onTabChange(item.id);
                  onClose();
                }}
              />
            ))}
          </div>

          {/* System Section */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-3">系統管理</h3>
            {systemNavItems.map((item) => (
              <NavButton 
                key={item.id} 
                item={item} 
                isActive={activeTab === item.id} 
                onClick={() => {
                  onTabChange(item.id);
                  onClose();
                }}
              />
            ))}
          </div>

        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-navy-800 bg-navy-900/50">
          <div className="space-y-1">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative text-slate-400 hover:bg-navy-800 hover:text-white"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              <span className="font-medium text-sm">{isDarkMode ? '淺色模式' : '深色模式'}</span>
            </button>

            {/* Download Icons */}
            <button
              onClick={handleDownloadIcons}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative text-slate-400 hover:bg-navy-800 hover:text-white"
            >
              <Download size={18} />
              <span className="font-medium text-sm">下載圖標</span>
            </button>

            {/* Version Info */}
            <button
              onClick={() => setShowVersion(!showVersion)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative text-slate-400 hover:bg-navy-800 hover:text-white"
            >
              <Info size={18} />
              <span className="font-medium text-sm">版本資訊</span>
            </button>
          </div>

          {showVersion && (
            <div className="mt-3 p-3 bg-navy-950 rounded-lg text-xs text-slate-400 border border-navy-800">
              <p className="font-bold text-slate-200 mb-1">FlowAI v1.0.0</p>
              <p>Build: 2026.02.23</p>
            </div>
          )}

          <div className="my-3 border-t border-navy-800"></div>

          {/* User Profile */}
          <div className="flex items-center gap-3 px-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-teal-900/20">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate text-white">John Doe</p>
              <p className="text-xs text-slate-400 truncate">系統管理員</p>
            </div>
            <button className="text-slate-400 hover:text-white transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
