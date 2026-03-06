import { ArrowUpRight, ArrowDownRight, ChevronRight, TrendingUp, FileText, AlertTriangle, Layers, Edit3, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';
import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import clsx from 'clsx';

// Mock Data Definitions
const mockDataMap: any = {
  all: {
    rejectionTags: ['#供應商未填', '#金額超出預算', '#附件缺失'],
    topModifiedFields: [
      { doc: '採購單', field: '預期交貨日' },
      { doc: '報銷單', field: '成本中心' },
      { doc: '合約', field: '付款條件' }
    ],
    bottlenecks: [
      { name: '財務審核', value: 85, time: '3.5天' },
      { name: '採購審查', value: 65, time: '2.1天' },
      { name: '法務檢查', value: 45, time: '1.8天' },
      { name: '經理簽核', value: 30, time: '0.9天' },
    ],
    efficiency: [
      { name: '財務部', avgTime: 4.5 },
      { name: '採購部', avgTime: 3.8 },
      { name: '研發部', avgTime: 3.2 },
      { name: '業務部', avgTime: 1.5 },
    ]
  },
  purchase: {
    rejectionTags: ['#單價錯誤', '#供應商未核准', '#預算不足'],
    topModifiedFields: [
      { doc: '採購單', field: '預期交貨日' },
      { doc: '採購單', field: '單價' },
      { doc: '採購單', field: '數量' }
    ],
    bottlenecks: [
      { name: '採購主管', value: 80, time: '2.5天' },
      { name: '詢價確認', value: 50, time: '1.5天' },
      { name: '財務預算', value: 40, time: '1.2天' }
    ],
    efficiency: [
      { name: '採購一課', avgTime: 2.8 },
      { name: '採購二課', avgTime: 3.5 },
      { name: '海外採購', avgTime: 5.2 },
    ]
  },
  sales: {
    rejectionTags: ['#信用額度不足', '#毛利過低', '#交期無法配合'],
    topModifiedFields: [
      { doc: '銷售單', field: '出貨日期' },
      { doc: '銷售單', field: '付款條件' },
      { doc: '銷售單', field: '客戶地址' }
    ],
    bottlenecks: [
      { name: '信用審核', value: 90, time: '1.8天' },
      { name: '業務主管', value: 30, time: '0.5天' },
      { name: '生管確認', value: 60, time: '1.2天' }
    ],
    efficiency: [
      { name: '國內業務', avgTime: 1.2 },
      { name: '國外業務', avgTime: 2.5 },
      { name: '通路開發', avgTime: 1.8 },
    ]
  },
  leave: {
    rejectionTags: ['#證明文件不足', '#代理人未確認', '#特休時數不足'],
    topModifiedFields: [
      { doc: '請假單', field: '開始時間' },
      { doc: '請假單', field: '代理人' },
      { doc: '請假單', field: '假別' }
    ],
    bottlenecks: [
      { name: '部門主管', value: 40, time: '0.5天' },
      { name: '人資核對', value: 20, time: '0.2天' }
    ],
    efficiency: [
      { name: '研發部', avgTime: 0.5 },
      { name: '業務部', avgTime: 0.8 },
      { name: '生產部', avgTime: 1.2 },
    ]
  },
  expense: {
    rejectionTags: ['#發票模糊', '#超支', '#科目錯誤'],
    topModifiedFields: [
      { doc: '報銷單', field: '金額' },
      { doc: '報銷單', field: '費用科目' },
      { doc: '報銷單', field: '摘要' }
    ],
    bottlenecks: [
      { name: '財務初審', value: 95, time: '3.0天' },
      { name: '部門主管', value: 30, time: '0.8天' }
    ],
    efficiency: [
      { name: '財務部', avgTime: 3.5 },
      { name: '總經理室', avgTime: 1.0 },
    ]
  }
};

// Mock data for multi-period comparison
const multiPeriodData = {
  month: [
    { name: '1月', current: 120, previous: 100 },
    { name: '2月', current: 150, previous: 130 },
    { name: '3月', current: 180, previous: 140 },
  ],
  quarter: [
    { name: 'Q1', current: 450, previous: 380 },
    { name: 'Q2', current: 520, previous: 410 },
    { name: 'Q3', current: 480, previous: 450 },
  ],
  year: [
    { name: '2022', current: 1500, previous: 1200 },
    { name: '2023', current: 1800, previous: 1500 },
    { name: '2024', current: 2100, previous: 1800 },
  ]
};

interface DashboardProps {
  dateRange?: {start: string, end: string};
  selectedDoc: string[];
  selectedDept: string[];
  selectedDocCategory: string[];
  selectedProcessType: string[];
}

export default function Dashboard({ 
  dateRange, 
  selectedDoc, 
  selectedDept,
  selectedDocCategory,
  selectedProcessType
}: DashboardProps) {

  const [comparisonType, setComparisonType] = useState<'month' | 'quarter' | 'year'>('month');

  const [data, setData] = useState({
    totalCount: 1250,
    countPercentage: 15,
    avgTime: 2.5,
    avgTimeComparison: 12, // negative is good (faster)
    submissionCount: 1200,
    rejectionCount: 50,
    rejectionRate: 4.2,
    rejectionTags: ['#供應商未填', '#金額超出預算'],
    topModifiedFields: [
      { doc: '採購單', field: '預期交貨日' },
      { doc: '報銷單', field: '成本中心' },
      { doc: '採購單', field: '稅號' }
    ],
    bottlenecks: mockDataMap.all.bottlenecks,
    efficiency: mockDataMap.all.efficiency,
    periodLabel: '指定區間'
  });

  useEffect(() => {
    // Simulate data changes based on filters
    const isSpecificDoc = !selectedDoc.includes('all');
    const isSpecificDept = !selectedDept.includes('all');
    const isSpecificCategory = !selectedDocCategory.includes('all');
    const isSpecificProcess = !selectedProcessType.includes('all');
    
    const docKey = isSpecificDoc && selectedDoc.length === 1 ? selectedDoc[0] : 'all';
    const mockSet = mockDataMap[docKey] || mockDataMap.all;
    
    // Adjust counts based on department selection to simulate subset
    let factor = 1;
    if (isSpecificDept) factor *= 0.3;
    if (isSpecificCategory) factor *= 0.5;
    if (isSpecificProcess) factor *= 0.8;
    
    setData(prev => ({
      ...prev,
      totalCount: Math.floor((isSpecificDoc ? Math.floor(Math.random() * 500) + 100 : 1250) * factor),
      countPercentage: isSpecificDoc ? Math.floor(Math.random() * 30) + 5 : 100,
      avgTime: isSpecificDoc ? (Math.random() * 3 + 1).toFixed(1) : 2.5,
      avgTimeComparison: isSpecificDoc ? Math.floor(Math.random() * 20) - 10 : 12,
      rejectionRate: isSpecificDoc ? (Math.random() * 10 + 2).toFixed(1) : 4.2,
      rejectionTags: mockSet.rejectionTags,
      topModifiedFields: mockSet.topModifiedFields,
      bottlenecks: mockSet.bottlenecks,
      efficiency: mockSet.efficiency,
      periodLabel: dateRange?.start && dateRange?.end ? `${dateRange.start} ~ ${dateRange.end}` : '指定區間',
    }));
  }, [dateRange, selectedDoc, selectedDept, selectedDocCategory, selectedProcessType]);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  const overallAverage = useMemo(() => {
    if (!data.efficiency || data.efficiency.length === 0) return 0;
    const sum = data.efficiency.reduce((acc: number, curr: any) => acc + curr.avgTime, 0);
    return parseFloat((sum / data.efficiency.length).toFixed(1));
  }, [data.efficiency]);

  return (
    <div className="space-y-6">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* A. Dynamic Traffic Card */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-slate-500 dark:text-slate-400 text-xs font-medium tracking-wide">送審件數</h3>
            <FileText size={16} className="text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-navy-900 dark:text-white mb-2">{data.totalCount.toLocaleString()}</p>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-400">
              <span>佔全公司</span>
              <span>{data.countPercentage}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${data.countPercentage}%` }}></div>
            </div>
          </div>
        </motion.div>

        {/* B. Efficiency Contrast Card */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-slate-500 dark:text-slate-400 text-xs font-medium tracking-wide">平均簽核天數</h3>
            <Clock size={16} className="text-emerald-500" />
          </div>
          <div className="flex items-end gap-2 mb-2">
            <p className="text-3xl font-bold text-navy-900 dark:text-white">{data.avgTime}</p>
            <span className="text-sm text-slate-500 mb-1">天</span>
          </div>
          <div className={clsx(
            "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full w-fit",
            Number(data.avgTimeComparison) < 0 ? "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" : "text-rose-500 bg-rose-50 dark:bg-rose-900/20"
          )}>
            {Number(data.avgTimeComparison) < 0 ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
            <span>{Math.abs(Number(data.avgTimeComparison))}% {Number(data.avgTimeComparison) < 0 ? '優於' : '落後'}平均</span>
          </div>
        </motion.div>

        {/* C. Quality Diagnosis Card */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-slate-500 dark:text-slate-400 text-xs font-medium tracking-wide">品質診斷 (駁回率)</h3>
            <AlertTriangle size={16} className="text-rose-500" />
          </div>
          <div className="flex justify-between items-end mb-2">
            <p className="text-3xl font-bold text-navy-900 dark:text-white">{data.rejectionRate}%</p>
          </div>
          
          {/* Stacked Bar */}
          <div className="flex h-2 w-full rounded-full overflow-hidden mb-2">
            <div className="bg-emerald-500 h-full" style={{ width: `${100 - Number(data.rejectionRate)}%` }}></div>
            <div className="bg-rose-500 h-full" style={{ width: `${data.rejectionRate}%` }}></div>
          </div>
          
          {/* Hotspot Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {data.rejectionTags.map(tag => (
              <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded border border-rose-100 dark:border-rose-800">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* E. Field Revision Heatmap Card (Updated) */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-slate-500 dark:text-slate-400 text-xs font-medium tracking-wide">異常修改熱區</h3>
            <Edit3 size={16} className="text-orange-500" />
          </div>
          <div className="space-y-2 mt-1">
            {data.topModifiedFields.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className={clsx(
                    "w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold",
                    idx === 0 ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" :
                    idx === 1 ? "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" :
                    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  )}>{idx + 1}</span>
                  <div className="flex flex-col">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{item.field}</span>
                    <span className="text-[10px] text-slate-400">{item.doc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-navy-800 p-6 rounded-xl border border-slate-100 dark:border-navy-700 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
            <h3 className="font-bold text-navy-900 dark:text-white">單據效率分析 (實際 vs 平均)</h3>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400"><div className="w-3 h-3 rounded-sm bg-blue-500"></div> 實際天數</span>
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400"><div className="w-3 h-3 border-t-2 border-dashed border-red-500"></div> 整體平均 ({overallAverage}天)</span>
            </div>
          </div>
          <div className="h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.efficiency} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-navy-700" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="avgTime" name="實際天數" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                <ReferenceLine y={overallAverage} stroke="red" strokeDasharray="3 3" />
                <ReferenceLine y={0} stroke="#000" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 text-center">
            * 紅色虛線代表所有單位的平均簽核天數
          </p>
        </div>

        <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-slate-100 dark:border-navy-700 shadow-sm">
          <h3 className="font-bold text-navy-900 dark:text-white mb-6">主要瓶頸</h3>
          <div className="space-y-6">
            {data.bottlenecks.map((item: any, i: number) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{item.name}</span>
                  <span className="text-rose-500 font-bold">平均延遲 {item.time}</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-full"
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-period comparison chart */}
        <div className="lg:col-span-3 bg-white dark:bg-navy-800 p-6 rounded-xl border border-slate-100 dark:border-navy-700 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
            <h3 className="font-bold text-navy-900 dark:text-white">多期比較 (送審件數)</h3>
            <div className="flex bg-slate-100 dark:bg-navy-900 rounded-lg p-1">
              <button 
                onClick={() => setComparisonType('month')}
                className={clsx("px-3 py-1 text-xs rounded-md transition-all", comparisonType === 'month' ? "bg-white dark:bg-navy-700 shadow-sm text-slate-900 dark:text-white" : "text-slate-500")}
              >月比較</button>
              <button 
                onClick={() => setComparisonType('quarter')}
                className={clsx("px-3 py-1 text-xs rounded-md transition-all", comparisonType === 'quarter' ? "bg-white dark:bg-navy-700 shadow-sm text-slate-900 dark:text-white" : "text-slate-500")}
              >季比較</button>
              <button 
                onClick={() => setComparisonType('year')}
                className={clsx("px-3 py-1 text-xs rounded-md transition-all", comparisonType === 'year' ? "bg-white dark:bg-navy-700 shadow-sm text-slate-900 dark:text-white" : "text-slate-500")}
              >年比較</button>
            </div>
          </div>
          <div className="h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={multiPeriodData[comparisonType]} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-navy-700" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
                <Bar dataKey="current" name="本期" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="previous" name="同期" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
