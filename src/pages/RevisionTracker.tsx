import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis, BarChart, Bar, Legend, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { RotateCcw, AlertTriangle, CheckSquare, User, FileText, LayoutTemplate, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

// Mock Data: Document Type
const docTypeData = [
  { name: '採購單', value: 45, color: '#0ea5e9' },
  { name: '費用報銷', value: 30, color: '#f59e0b' },
  { name: '合約', value: 15, color: '#6366f1' },
  { name: '其他', value: 10, color: '#94a3b8' },
];

// Mock Data: Creator
const creatorData = [
  { name: '王小明', revisions: 15, docs: 45 },
  { name: '李大華', revisions: 12, docs: 30 },
  { name: '陳美玲', revisions: 8, docs: 50 },
  { name: '張志豪', revisions: 5, docs: 40 },
  { name: '林雅婷', revisions: 2, docs: 25 },
];

// Mock Data: Field Analysis
const fieldData = [
  { field: '預期交貨日', errorRate: 82, desc: '使用者常混淆出貨日與到貨日' },
  { field: '成本中心', errorRate: 45, desc: '選錯部門代碼' },
  { field: '稅號', errorRate: 30, desc: '漏填或格式錯誤' },
  { field: '付款條件', errorRate: 15, desc: '未依合約選擇' },
];

// Mock Data: Monthly Trend (Replacement for Scatter)
const trendData = [
  { month: '9月', revisions: 120, rate: 12 },
  { month: '10月', revisions: 115, rate: 11 },
  { month: '11月', revisions: 140, rate: 14 }, // Spike
  { month: '12月', revisions: 90, rate: 9 },
  { month: '1月', revisions: 85, rate: 8 },
  { month: '2月', revisions: 70, rate: 7 }, // Improvement
];

export default function RevisionTracker() {
  const [viewMode, setViewMode] = useState<'doc' | 'creator' | 'field'>('doc');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">修改頻率追蹤</h1>
          <p className="text-slate-500 dark:text-slate-400">識別重工循環、模糊欄位與人員培訓需求。</p>
        </div>

        <div className="flex bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('doc')}
            className={clsx(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2",
              viewMode === 'doc' ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
          >
            <FileText size={16} /> 單據別
          </button>
          <button 
            onClick={() => setViewMode('creator')}
            className={clsx(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2",
              viewMode === 'creator' ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
          >
            <User size={16} /> 製單人別
          </button>
          <button 
            onClick={() => setViewMode('field')}
            className={clsx(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2",
              viewMode === 'field' ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
          >
            <LayoutTemplate size={16} /> 欄位分析
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Chart Area */}
          <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm min-h-[400px]">
            <h3 className="font-bold text-slate-900 dark:text-white mb-6">
              {viewMode === 'doc' && '各類單據修改佔比'}
              {viewMode === 'creator' && '製單人修改頻率'}
              {viewMode === 'field' && '高頻修改欄位 TOP 5'}
            </h3>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                {viewMode === 'doc' ? (
                  <PieChart>
                    <Pie
                      data={docTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {docTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                ) : viewMode === 'creator' ? (
                  <BarChart data={creatorData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-neutral-700" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" tick={{ fill: '#64748b' }} width={60} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Legend />
                    <Bar dataKey="revisions" name="修改次數" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={12} />
                    <Bar dataKey="docs" name="總單據量" fill="#cbd5e1" radius={[0, 4, 4, 0]} barSize={12} />
                  </BarChart>
                ) : (
                  <BarChart data={fieldData} layout="vertical" margin={{ left: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-neutral-700" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="field" type="category" tick={{ fill: '#64748b' }} width={80} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="errorRate" name="錯誤率 (%)" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Trend Chart (Replacement for Scatter) */}
          <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white">月度修改趨勢</h3>
              <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                <TrendingUp size={16} />
                <span>較上月改善 12%</span>
              </div>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} className="dark:stroke-neutral-700" />
                  <XAxis dataKey="month" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} dy={10} />
                  <YAxis yAxisId="left" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="revisions" name="總修改次數" stroke="#0ea5e9" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                  <Line yAxisId="right" type="monotone" dataKey="rate" name="修改率 (%)" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">欄位級診斷</h3>
            <div className="space-y-3">
              {fieldData.map((item, idx) => (
                <div key={idx} className={clsx(
                  "p-3 border rounded-lg relative overflow-hidden group cursor-pointer transition-colors",
                  idx === 0 ? "border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/10" : 
                  idx === 1 ? "border-orange-200 dark:border-orange-900 bg-orange-50 dark:bg-orange-900/10" :
                  "border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900"
                )}>
                  <div className="relative flex justify-between items-center">
                    <div>
                      <span className={clsx(
                        "text-xs font-bold uppercase tracking-wider",
                        idx === 0 ? "text-red-600 dark:text-red-400" : 
                        idx === 1 ? "text-orange-600 dark:text-orange-400" : "text-slate-500 dark:text-slate-400"
                      )}>
                        {idx === 0 ? "高錯誤率" : idx === 1 ? "中等錯誤率" : "一般"}
                      </span>
                      <h4 className="font-bold text-slate-900 dark:text-white">{item.field}</h4>
                    </div>
                    <span className={clsx(
                      "text-xl font-bold",
                      idx === 0 ? "text-red-600 dark:text-red-400" : 
                      idx === 1 ? "text-orange-600 dark:text-orange-400" : "text-slate-500 dark:text-slate-400"
                    )}>{item.errorRate}%</span>
                  </div>
                  <p className="relative text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
