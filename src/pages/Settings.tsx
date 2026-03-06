import { useState } from 'react';
import { Save, Server, Database, Globe } from 'lucide-react';

export default function Settings() {
  const [serverUrl, setServerUrl] = useState('https://api.flowai.com/v1');
  const [accountSet, setAccountSet] = useState('AC_2026_TW_HQ');
  const [language, setLanguage] = useState('zh-TW');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">系統設定</h1>
          <p className="text-slate-500 dark:text-slate-400">管理伺服器連線與帳套資訊。</p>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm max-w-2xl">
        <h3 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Server size={20} className="text-teal-600" />
          連線設定
        </h3>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              伺服器網址 (Server URL)
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
              />
            </div>
            <p className="text-xs text-slate-500">API 伺服器的主要端點。</p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              帳套代碼 (Account Set)
            </label>
            <div className="relative">
              <Database className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={accountSet}
                onChange={(e) => setAccountSet(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
              />
            </div>
            <p className="text-xs text-slate-500">目前操作的企業帳套環境。</p>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-neutral-700">
            <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors shadow-sm">
              <Save size={18} />
              儲存設定
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
