import React from 'react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Two-button switcher to keep Buffalo Milk and Cow Milk customer lists separate.
 */
export default function MilkCategoryTabs({
  activeCategory,
  onChange,
  buffaloCount = 0,
  cowCount = 0,
}) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-2xl">
      <button
        type="button"
        onClick={() => onChange('buffalo')}
        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
          activeCategory === 'buffalo'
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
        }`}
      >
        <span>🐃</span>
        <span className="truncate">{t('buffaloMilk')}</span>
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
            activeCategory === 'buffalo' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
          }`}
        >
          {buffaloCount}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onChange('cow')}
        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
          activeCategory === 'cow'
            ? 'bg-emerald-600 text-white shadow-sm'
            : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
        }`}
      >
        <span>🐄</span>
        <span className="truncate">{t('cowMilk')}</span>
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
            activeCategory === 'cow' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
          }`}
        >
          {cowCount}
        </span>
      </button>
    </div>
  );
}
