import { useState, useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import clsx from 'clsx';

// --- Mock Data ---

const DEPARTMENTS = ['業務部', '財務部', '生產部', '人資部', '研發部', '總經理室'];
const DOC_TYPES = ['採購單', '銷售單', '請假單', '報銷單', '合約', '招聘申請'];

// Helper to generate random data
const generateData = () => {
  const data = [];
  for (const dept of DEPARTMENTS) {
    for (const doc of DOC_TYPES) {
      data.push({
        dept,
        doc,
        submissionCount: Math.floor(Math.random() * 200) + 10,
        rejectionCount: Math.floor(Math.random() * 20),
        avgTime: parseFloat((Math.random() * 5 + 0.5).toFixed(1)), // 0.5 to 5.5 days
      });
    }
  }
  return data;
};

const rawData = generateData();

interface RankingAnalysisProps {
  dateRange?: {start: string, end: string};
  selectedDoc: string[];
  selectedDept: string[];
  selectedDocCategory: string[];
  selectedProcessType: string[];
}

export default function RankingAnalysis({ 
  dateRange,
  selectedDoc, 
  selectedDept,
  selectedDocCategory,
  selectedProcessType
}: RankingAnalysisProps) {
  // --- State for View Modes ---
  const [rejectionViewMode, setRejectionViewMode] = useState<'doc' | 'dept'>('doc');
  const [rejectionMetric, setRejectionMetric] = useState<'count' | 'rate'>('count');

  // --- Data Processing ---

  // 1. Submission Ranking (Rank Documents, Filter by Dept)
  // Use global selectedDept if set, otherwise show all
  const submissionData = useMemo(() => {
    const isSpecificDept = !selectedDept.includes('all');
    const filtered = !isSpecificDept 
      ? rawData 
      : rawData.filter(d => {
          // Map global dept IDs to mock data names
          const deptNameMap: Record<string, string> = {
            'sales_dept': '業務部',
            'finance_dept': '財務部',
            'prod_dept': '生產部',
            'hr_dept': '人資部',
            'rd_dept': '研發部',
            'gm_office': '總經理室'
          };
          return selectedDept.some(deptId => d.dept === deptNameMap[deptId]);
        });
    
    // Aggregate by Doc
    const agg: Record<string, number> = {};
    filtered.forEach(d => {
      agg[d.doc] = (agg[d.doc] || 0) + d.submissionCount;
    });

    return Object.entries(agg)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [selectedDept, selectedDocCategory, selectedProcessType, dateRange]);

  // 2. Rejection Ranking (Switchable View)
  // Filter by both if selected
  const rejectionData = useMemo(() => {
    const agg: Record<string, { rejected: number, total: number }> = {};
    
    // Filter first
    const filtered = rawData.filter(d => {
       const deptNameMap: Record<string, string> = {
            'sales_dept': '業務部',
            'finance_dept': '財務部',
            'prod_dept': '生產部',
            'hr_dept': '人資部',
            'rd_dept': '研發部',
            'gm_office': '總經理室'
          };
       const docNameMap: Record<string, string> = {
          'purchase': '採購單',
          'sales': '銷售單',
          'leave': '請假單',
          'expense': '報銷單',
          'contract': '合約',
          'recruit': '招聘申請'
       };

       const matchDept = selectedDept.includes('all') || selectedDept.some(deptId => d.dept === deptNameMap[deptId]);
       const matchDoc = selectedDoc.includes('all') || selectedDoc.some(docId => d.doc === docNameMap[docId]);
       return matchDept && matchDoc;
    });

    filtered.forEach(d => {
      const key = rejectionViewMode === 'doc' ? d.doc : d.dept;
      if (!agg[key]) agg[key] = { rejected: 0, total: 0 };
      agg[key].rejected += d.rejectionCount;
      agg[key].total += d.submissionCount;
    });

    return Object.entries(agg)
      .map(([name, { rejected, total }]) => ({
        name,
        value: rejectionMetric === 'count' ? rejected : parseFloat(((rejected / total) * 100).toFixed(1)),
        total // keep for tooltip
      }))
      .sort((a, b) => b.value - a.value);
  }, [rejectionViewMode, rejectionMetric, selectedDoc, selectedDept, selectedDocCategory, selectedProcessType, dateRange]);

  // 3. Document Approval Time Ranking (Rank Documents, Filter by Dept)
  const docTimeData = useMemo(() => {
    const isSpecificDept = !selectedDept.includes('all');
    const filtered = !isSpecificDept 
      ? rawData 
      : rawData.filter(d => {
          const deptNameMap: Record<string, string> = {
            'sales_dept': '業務部',
            'finance_dept': '財務部',
            'prod_dept': '生產部',
            'hr_dept': '人資部',
            'rd_dept': '研發部',
            'gm_office': '總經理室'
          };
          return selectedDept.some(deptId => d.dept === deptNameMap[deptId]);
        });

    const agg: Record<string, { sum: number, count: number }> = {};
    filtered.forEach(d => {
      if (!agg[d.doc]) agg[d.doc] = { sum: 0, count: 0 };
      agg[d.doc].sum += d.avgTime;
      agg[d.doc].count += 1;
    });

    return Object.entries(agg)
      .map(([name, { sum, count }]) => ({ name, value: parseFloat((sum / count).toFixed(1)) }))
      .sort((a, b) => b.value - a.value);
  }, [selectedDept, selectedDocCategory, selectedProcessType, dateRange]);

  // 4. Department Approval Time Ranking (Rank Departments, Filter by Doc)
  const deptTimeData = useMemo(() => {
    const isSpecificDoc = !selectedDoc.includes('all');
    const filtered = !isSpecificDoc 
      ? rawData 
      : rawData.filter(d => {
          const docNameMap: Record<string, string> = {
            'purchase': '採購單',
            'sales': '銷售單',
            'leave': '請假單',
            'expense': '報銷單',
            'contract': '合約',
            'recruit': '招聘申請'
         };
         return selectedDoc.some(docId => d.doc === docNameMap[docId]);
      });

    const agg: Record<string, { sum: number, count: number }> = {};
    filtered.forEach(d => {
      if (!agg[d.dept]) agg[d.dept] = { sum: 0, count: 0 };
      agg[d.dept].sum += d.avgTime;
      agg[d.dept].count += 1;
    });

    return Object.entries(agg)
      .map(([name, { sum, count }]) => ({ name, value: parseFloat((sum / count).toFixed(1)) }))
      .sort((a, b) => b.value - a.value);
  }, [selectedDoc, selectedDocCategory, selectedProcessType, dateRange]);


  // --- Render Helpers ---

  const CustomTooltip = ({ active, payload, label, unit = '' }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-navy-900 p-3 border border-slate-100 dark:border-navy-700 rounded-lg shadow-lg">
          <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {payload[0].name}: <span className="font-bold text-navy-900 dark:text-white">{payload[0].value}{unit}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">排名分析</h1>
          <p className="text-slate-500 dark:text-slate-400">各維度數據排行，識別績效優劣與異常。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Chart 1: Submission Count */}
        <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-slate-100 dark:border-navy-700 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">單據送審件數排行</h3>
            <span className="text-xs text-slate-500">{selectedDept.includes('all') ? '所有部門' : selectedDept.join(', ')}</span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={submissionData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-navy-700" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{ fill: '#64748b', fontSize: 12 }} width={70} />
                <Tooltip content={<CustomTooltip unit=" 件" />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" name="件數" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                  {submissionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? '#3b82f6' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Rejection Ranking */}
        <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-slate-100 dark:border-navy-700 shadow-sm">
          <div className="flex flex-col gap-3 mb-6">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-900 dark:text-white">駁回排行分析</h3>
              <div className="flex bg-slate-100 dark:bg-navy-900 rounded-lg p-1">
                <button 
                  onClick={() => setRejectionMetric('count')}
                  className={clsx("px-3 py-1 text-xs rounded-md transition-all", rejectionMetric === 'count' ? "bg-white dark:bg-navy-700 shadow-sm text-slate-900 dark:text-white" : "text-slate-500")}
                >件數</button>
                <button 
                  onClick={() => setRejectionMetric('rate')}
                  className={clsx("px-3 py-1 text-xs rounded-md transition-all", rejectionMetric === 'rate' ? "bg-white dark:bg-navy-700 shadow-sm text-slate-900 dark:text-white" : "text-slate-500")}
                >比例 (%)</button>
              </div>
            </div>
            <div className="flex justify-end">
               <div className="flex bg-slate-100 dark:bg-navy-900 rounded-lg p-1">
                <button 
                  onClick={() => setRejectionViewMode('doc')}
                  className={clsx("px-3 py-1 text-xs rounded-md transition-all", rejectionViewMode === 'doc' ? "bg-white dark:bg-navy-700 shadow-sm text-slate-900 dark:text-white" : "text-slate-500")}
                >依單據</button>
                <button 
                  onClick={() => setRejectionViewMode('dept')}
                  className={clsx("px-3 py-1 text-xs rounded-md transition-all", rejectionViewMode === 'dept' ? "bg-white dark:bg-navy-700 shadow-sm text-slate-900 dark:text-white" : "text-slate-500")}
                >依部門</button>
              </div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rejectionData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-navy-700" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{ fill: '#64748b', fontSize: 12 }} width={70} />
                <Tooltip content={<CustomTooltip unit={rejectionMetric === 'rate' ? '%' : ' 件'} />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" name={rejectionMetric === 'rate' ? '駁回率' : '駁回數'} fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20}>
                   {rejectionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? '#ef4444' : '#fca5a5'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Doc Approval Time */}
        <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-slate-100 dark:border-navy-700 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">單據平均簽核時間排行</h3>
            <span className="text-xs text-slate-500">{selectedDept.includes('all') ? '所有部門' : selectedDept.join(', ')}</span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={docTimeData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-navy-700" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{ fill: '#64748b', fontSize: 12 }} width={70} />
                <Tooltip content={<CustomTooltip unit=" 天" />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" name="平均天數" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20}>
                   {docTimeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? '#10b981' : '#86efac'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Dept Approval Time */}
        <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-slate-100 dark:border-navy-700 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">部門簽核時間排行</h3>
            <span className="text-xs text-slate-500">{selectedDoc.includes('all') ? '所有單據' : selectedDoc.join(', ')}</span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptTimeData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} className="dark:stroke-navy-700" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{ fill: '#64748b', fontSize: 12 }} width={70} />
                <Tooltip content={<CustomTooltip unit=" 天" />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" name="平均天數" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20}>
                   {deptTimeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? '#8b5cf6' : '#c4b5fd'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
