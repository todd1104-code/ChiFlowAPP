import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Line, Scatter, Cell, Legend } from 'recharts';
import { Clock, AlertCircle, Briefcase } from 'lucide-react';
import clsx from 'clsx';
import { useMemo } from 'react';

// Mock Data: Approval Time (Slowest Top 10)
const rawApprovalTimeData = [
  { name: '陳經理 (財務)', time: 48, role: '財務部', deptId: 'finance_dept' },
  { name: '林總監 (研發)', time: 36, role: '研發部', deptId: 'rd_dept' },
  { name: '張副理 (採購)', time: 28, role: '採購部', deptId: 'prod_dept' }, // Assuming Purchase is under Prod or separate. Let's map to Prod for demo
  { name: '王協理 (業務)', time: 24, role: '業務部', deptId: 'sales_dept' },
  { name: '李課長 (人資)', time: 18, role: '人資部', deptId: 'hr_dept' },
  { name: '趙組長 (IT)', time: 12, role: '資訊部', deptId: 'gm_office' }, // IT under GM office for demo
  { name: '吳主任 (總務)', time: 8, role: '總務部', deptId: 'gm_office' },
];

// Mock Data: Rejection Stats
const rawRejectionStatsData = [
  { name: '陳經理', rejections: 45, rate: 15, workload: 300, deptId: 'finance_dept' },
  { name: '林總監', rejections: 12, rate: 5, workload: 240, deptId: 'rd_dept' },
  { name: '張副理', rejections: 38, rate: 12, workload: 310, deptId: 'prod_dept' },
  { name: '王協理', rejections: 8, rate: 3, workload: 280, deptId: 'sales_dept' },
  { name: '李課長', rejections: 25, rate: 18, workload: 140, deptId: 'hr_dept' }, 
  { name: '趙組長', rejections: 5, rate: 2, workload: 200, deptId: 'gm_office' },
];

// Mock Data: Workload Backlog
const rawWorkloadData = [
  { name: '陳經理', pending: 42, critical: 15, deptId: 'finance_dept' },
  { name: '張副理', pending: 35, critical: 8, deptId: 'prod_dept' },
  { name: '林總監', pending: 28, critical: 12, deptId: 'rd_dept' },
  { name: '王協理', pending: 15, critical: 2, deptId: 'sales_dept' },
  { name: '李課長', pending: 8, critical: 0, deptId: 'hr_dept' },
];

interface ApproverAnalysisProps {
  dateRange?: {start: string, end: string};
  selectedDoc: string[];
  selectedDept: string[];
  selectedDocCategory: string[];
  selectedProcessType: string[];
}

export default function ApproverAnalysis({ 
  dateRange,
  selectedDoc, 
  selectedDept,
  selectedDocCategory,
  selectedProcessType
}: ApproverAnalysisProps) {
  
  // Filter Data based on selectedDept
  const approvalTimeData = useMemo(() => {
    if (selectedDept.includes('all')) return rawApprovalTimeData;
    return rawApprovalTimeData.filter(d => selectedDept.includes(d.deptId));
  }, [selectedDept, selectedDocCategory, selectedProcessType, dateRange]);

  const rejectionStatsData = useMemo(() => {
    if (selectedDept.includes('all')) return rawRejectionStatsData;
    return rawRejectionStatsData.filter(d => selectedDept.includes(d.deptId));
  }, [selectedDept, selectedDocCategory, selectedProcessType, dateRange]);

  const workloadData = useMemo(() => {
    if (selectedDept.includes('all')) return rawWorkloadData;
    return rawWorkloadData.filter(d => selectedDept.includes(d.deptId));
  }, [selectedDept, selectedDocCategory, selectedProcessType, dateRange]);

  const approvalCountData = useMemo(() => {
    return [...rejectionStatsData].sort((a, b) => b.workload - a.workload);
  }, [rejectionStatsData]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">簽核人效能分析</h1>
          <p className="text-slate-500 dark:text-slate-400">識別簽核瓶頸、高駁回率人員與工作負荷分佈。</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-neutral-800 p-5 rounded-2xl border border-slate-100 dark:border-neutral-700 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl text-orange-600 dark:text-orange-400">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">平均簽核時效最長</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
              {approvalTimeData.length > 0 ? approvalTimeData[0].name : '-'} 
              <span className="text-sm font-normal text-slate-500 ml-1">
                ({approvalTimeData.length > 0 ? approvalTimeData[0].time : 0}h)
              </span>
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 p-5 rounded-2xl border border-slate-100 dark:border-neutral-700 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl text-red-600 dark:text-red-400">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">最高駁回率</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
               {rejectionStatsData.length > 0 
                  ? [...rejectionStatsData].sort((a,b) => b.rate - a.rate)[0].name 
                  : '-'}
               <span className="text-sm font-normal text-slate-500 ml-1">
                 ({rejectionStatsData.length > 0 ? [...rejectionStatsData].sort((a,b) => b.rate - a.rate)[0].rate : 0}%)
               </span>
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 p-5 rounded-2xl border border-slate-100 dark:border-neutral-700 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
            <Briefcase size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">最大積壓量</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
               {workloadData.length > 0 
                  ? [...workloadData].sort((a,b) => b.pending - a.pending)[0].name 
                  : '-'}
               <span className="text-sm font-normal text-slate-500 ml-1">
                 ({workloadData.length > 0 ? [...workloadData].sort((a,b) => b.pending - a.pending)[0].pending : 0}件)
               </span>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Approval Time Ranking */}
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white mb-6">平均簽核時間排名 (小時)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={approvalTimeData} layout="vertical" margin={{ left: 40, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-neutral-700" />
                <XAxis type="number" tick={{ fill: '#64748b' }} />
                <YAxis dataKey="name" type="category" tick={{ fill: '#64748b' }} width={100} />
                <Tooltip 
                  cursor={{fill: 'transparent'}} 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="time" name="平均時間 (小時)" radius={[0, 4, 4, 0]} barSize={20}>
                  {approvalTimeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.time > 30 ? '#f97316' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 text-center">
            <span className="inline-block w-3 h-3 bg-orange-500 rounded-sm mr-1"></span> 逾時風險
            <span className="inline-block w-3 h-3 bg-blue-500 rounded-sm ml-4 mr-1"></span> 正常
          </p>
        </div>

        {/* Chart 2: Approval Count Ranking */}
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white mb-6">人員審批次數排名</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={approvalCountData} layout="vertical" margin={{ left: 40, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-neutral-700" />
                <XAxis type="number" tick={{ fill: '#64748b' }} />
                <YAxis dataKey="name" type="category" tick={{ fill: '#64748b' }} width={100} />
                <Tooltip 
                  cursor={{fill: 'transparent'}} 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="workload" name="審批次數" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Workload Backlog */}
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white mb-6">待處理單據積壓</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workloadData} margin={{ top: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} className="dark:stroke-neutral-700" />
                <XAxis dataKey="name" tick={{ fill: '#64748b' }} />
                <YAxis tick={{ fill: '#64748b' }} />
                <Tooltip 
                  cursor={{fill: 'transparent'}} 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
                <Bar dataKey="pending" name="一般待辦" stackId="a" fill="#94a3b8" radius={[0, 0, 4, 4]} barSize={40} />
                <Bar dataKey="critical" name="急件/逾時" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Rejection Analysis (Scatter/Composed) */}
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white mb-6">駁回行為分析 (駁回率 vs. 處理量)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={rejectionStatsData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" className="dark:stroke-neutral-700" />
                <XAxis dataKey="name" tick={{ fill: '#64748b' }} scale="point" padding={{ left: 30, right: 30 }} />
                <YAxis yAxisId="left" orientation="left" label={{ value: '駁回率 (%)', angle: -90, position: 'insideLeft', fill: '#64748b' }} tick={{ fill: '#64748b' }} />
                <YAxis yAxisId="right" orientation="right" label={{ value: '總處理量 (件)', angle: 90, position: 'insideRight', fill: '#64748b' }} tick={{ fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
                <Bar yAxisId="right" dataKey="workload" name="總處理量" barSize={30} fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                <Line yAxisId="left" type="monotone" dataKey="rate" name="駁回率 (%)" stroke="#ef4444" strokeWidth={3} dot={{ r: 6, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
            * 柱狀圖代表該簽核人的總處理單據量，折線代表其駁回比率。高駁回率且低處理量可能代表標準過嚴或針對性審核。
          </p>
        </div>
      </div>
    </div>
  );
}
