import { TrendingUp, Target, Clock, Tag, Menu as MenuIcon } from 'lucide-react'
import type { Stats } from '../types'

interface StatsDashboardProps {
  stats: Stats
  t: any
  setIsMobileMenuOpen: (o: boolean) => void
}

export const StatsDashboard = ({ stats, t, setIsMobileMenuOpen }: StatsDashboardProps) => {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-10 custom-scrollbar animate-in fade-in duration-300">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex items-center gap-4">
          <button 
            className="lg:hidden p-2 text-rose-subtle hover:bg-rose-surface rounded-xl transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label={t.menu}
          >
            <MenuIcon size={24} />
          </button>
          <h2 className="text-3xl font-bold text-rose-iris tracking-tight">{t.statsTitle}</h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-rose-surface p-6 rounded-2xl border border-rose-overlay shadow-sm space-y-2">
            <div className="p-2 bg-rose-pine/10 w-fit rounded-lg text-rose-pine"><TrendingUp size={24} /></div>
            <p className="text-sm font-bold text-rose-subtle uppercase tracking-widest">{t.totalTasks}</p>
            <p className="text-4xl font-black text-rose-text">{stats.total}</p>
          </div>
          <div className="bg-rose-surface p-6 rounded-2xl border border-rose-overlay shadow-sm space-y-2">
            <div className="p-2 bg-rose-foam/10 w-fit rounded-lg text-rose-foam"><Target size={24} /></div>
            <p className="text-sm font-bold text-rose-subtle uppercase tracking-widest">{t.completedLabel}</p>
            <p className="text-4xl font-black text-rose-foam">{stats.completed}</p>
          </div>
          <div className="bg-rose-surface p-6 rounded-2xl border border-rose-overlay shadow-sm space-y-2">
            <div className="p-2 bg-rose-gold/10 w-fit rounded-lg text-rose-gold"><Clock size={24} /></div>
            <p className="text-sm font-bold text-rose-subtle uppercase tracking-widest">{t.pendingLabel}</p>
            <p className="text-4xl font-black text-rose-gold">{stats.pending}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-rose-surface p-8 rounded-2xl border border-rose-overlay shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-rose-text flex items-center gap-2">
              <TrendingUp size={20} className="text-rose-iris" /> {t.productivity}
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-rose-subtle uppercase tracking-wider">{t.completedLabel}</span>
                <span className="text-2xl font-black text-rose-iris">{stats.percent}%</span>
              </div>
              <div className="w-full h-4 bg-rose-overlay rounded-full overflow-hidden">
                <div 
                  className="h-full bg-rose-iris transition-all duration-1000 ease-out" 
                  style={{ width: `${stats.percent}%` }} 
                />
              </div>
            </div>
          </div>

          <div className="bg-rose-surface p-8 rounded-2xl border border-rose-overlay shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-rose-text flex items-center gap-2">
              <Tag size={20} className="text-rose-pine" /> {t.topTags}
            </h3>
            <div className="space-y-3">
              {stats.topTags.length > 0 ? stats.topTags.map((tag, idx) => (
                <div key={tag.name} className="flex items-center gap-4">
                  <span className="text-xs font-bold text-rose-muted w-4">#{idx + 1}</span>
                  <div className="flex-1 flex items-center justify-between bg-rose-base/50 p-2 px-4 rounded-xl border border-rose-overlay hover:border-rose-pine transition-all">
                    <span className="text-sm font-bold text-rose-text uppercase tracking-wide">{tag.name}</span>
                    <span className="text-xs font-black text-rose-pine bg-rose-pine/10 p-1 px-2 rounded-lg">{tag.count}</span>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-rose-muted italic">{t.noTasks}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
