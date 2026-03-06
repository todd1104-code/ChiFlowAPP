import { useState, Suspense, lazy } from 'react';
import Layout from './components/Layout';
import { Loader2 } from 'lucide-react';

// Lazy load pages for performance optimization
const Dashboard = lazy(() => import('./pages/Dashboard'));
const RankingAnalysis = lazy(() => import('./pages/RankingAnalysis'));
const RevisionTracker = lazy(() => import('./pages/RevisionTracker'));
const ApproverAnalysis = lazy(() => import('./pages/ApproverAnalysis'));
const Settings = lazy(() => import('./pages/Settings'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-[calc(100vh-200px)]">
    <div className="flex flex-col items-center gap-3 text-slate-400">
      <Loader2 className="animate-spin" size={32} />
      <span className="text-sm font-medium">載入中...</span>
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedDoc, setSelectedDoc] = useState<string[]>(['all']);
  const [selectedDept, setSelectedDept] = useState<string[]>(['all']);
  const [selectedDocCategory, setSelectedDocCategory] = useState<string[]>(['all']);
  const [selectedProcessType, setSelectedProcessType] = useState<string[]>(['all']);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard 
          dateRange={dateRange} 
          selectedDoc={selectedDoc}
          selectedDept={selectedDept}
          selectedDocCategory={selectedDocCategory}
          selectedProcessType={selectedProcessType}
        />;
      case 'ranking':
        return <RankingAnalysis 
          dateRange={dateRange}
          selectedDoc={selectedDoc}
          selectedDept={selectedDept}
          selectedDocCategory={selectedDocCategory}
          selectedProcessType={selectedProcessType}
        />;
      case 'revision':
        return <RevisionTracker />;
      case 'approver':
        return <ApproverAnalysis 
          dateRange={dateRange}
          selectedDoc={selectedDoc}
          selectedDept={selectedDept}
          selectedDocCategory={selectedDocCategory}
          selectedProcessType={selectedProcessType}
        />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard 
          dateRange={dateRange}
          selectedDoc={selectedDoc}
          selectedDept={selectedDept}
          selectedDocCategory={selectedDocCategory}
          selectedProcessType={selectedProcessType}
        />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      dateRange={dateRange}
      onDateRangeChange={setDateRange}
      selectedDoc={selectedDoc}
      onDocChange={setSelectedDoc}
      selectedDept={selectedDept}
      onDeptChange={setSelectedDept}
      selectedDocCategory={selectedDocCategory}
      onDocCategoryChange={setSelectedDocCategory}
      selectedProcessType={selectedProcessType}
      onProcessTypeChange={setSelectedProcessType}
    >
      <Suspense fallback={<LoadingFallback />}>
        {renderContent()}
      </Suspense>
    </Layout>
  );
}
