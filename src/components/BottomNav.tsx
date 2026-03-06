import { 
  LayoutDashboard, 
  Activity, 
  Trophy, 
  RotateCcw,
  UserCheck
} from 'lucide-react';
import { NavItem } from '../types';
import clsx from 'clsx';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: '儀表板', icon: 'LayoutDashboard', path: '/' },
  { id: 'ranking', label: '排名分析', icon: 'Trophy', path: '/ranking' },
  { id: 'revision', label: '修改追蹤', icon: 'RotateCcw', path: '/revision' },
  { id: 'approver', label: '簽核人', icon: 'UserCheck', path: '/approver' },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-navy-950 border-t border-slate-200 dark:border-navy-800 z-40 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = {
            LayoutDashboard,
            Activity,
            Trophy,
            RotateCcw,
            UserCheck
          }[item.icon] || LayoutDashboard;

          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={clsx(
                "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors",
                isActive 
                  ? "text-teal-600 dark:text-teal-400" 
                  : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
