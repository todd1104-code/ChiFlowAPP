import { Insight } from '../types';
import { Lightbulb, ArrowRight, Stethoscope, AlertTriangle, CheckCircle } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'motion/react';

interface InsightCardProps {
  insight: Insight;
}

export default function InsightCard({ insight }: InsightCardProps) {
  const severityColor = {
    high: 'border-l-danger bg-red-50/50 dark:bg-red-900/20',
    medium: 'border-l-warning bg-orange-50/50 dark:bg-orange-900/20',
    low: 'border-l-success bg-green-50/50 dark:bg-green-900/20'
  }[insight.severity];

  const iconColor = {
    high: 'text-danger',
    medium: 'text-warning',
    low: 'text-success'
  }[insight.severity];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        "bg-white dark:bg-navy-800 rounded-lg p-4 shadow-sm border border-slate-100 dark:border-navy-700 border-l-4 mb-4 hover:shadow-md transition-all",
        severityColor
      )}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className={clsx("mt-1", iconColor)}>
          {insight.severity === 'high' ? <AlertTriangle size={18} /> : <Stethoscope size={18} />}
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm leading-tight mb-1">
            {insight.finding}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {insight.reasoning}
          </p>
        </div>
      </div>

      <div className="bg-white/60 dark:bg-navy-900/50 rounded p-3 mb-3 border border-slate-100 dark:border-navy-700">
        <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 mb-1">
          <Lightbulb size={14} />
          <span className="text-xs font-bold uppercase tracking-wider">處方建議</span>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">
          {insight.prescription}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle size={12} />
          <span>{insight.impact}</span>
        </div>
        <button className="text-xs text-navy-700 dark:text-navy-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium flex items-center gap-1 transition-colors">
          應用修復 <ArrowRight size={12} />
        </button>
      </div>
    </motion.div>
  );
}
