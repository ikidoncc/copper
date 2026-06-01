import { LayoutList, Clock, History, CalendarClock, CheckCircle2, Circle, List, Languages, Moon, Sun, ListTodo, BarChart2, X } from 'lucide-react'
import type { Filter, Language, View } from '../types'

interface SidebarProps {
  t: any
  filter: Filter
  setFilter: (f: Filter) => void
  activeView: View
  setActiveView: (v: View) => void
  lang: Language
  toggleLang: () => void
  theme: string
  toggleTheme: () => void
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (o: boolean) => void
}

export const Sidebar = ({ 
  t, filter, setFilter, activeView, setActiveView, lang, toggleLang, theme, toggleTheme, isMobileMenuOpen, setIsMobileMenuOpen 
}: SidebarProps) => {
  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-rose-surface border-r border-rose-overlay flex flex-col shrink-0 transition-transform duration-300 ease-in-out
      lg:relative lg:translate-x-0
      ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="p-6 border-b border-rose-overlay flex justify-between items-center shrink-0">
        <h1 className="text-2xl font-bold text-rose-iris tracking-tight flex items-center gap-2">
          <LayoutList size={24} /> {t.title}
        </h1>
        <button className="lg:hidden p-1 text-rose-subtle" onClick={() => setIsMobileMenuOpen(false)}>
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="p-4 space-y-1">
          <button
            onClick={() => setActiveView('tasks')}
            className={`w-full px-4 py-2.5 text-sm rounded-xl transition-all flex items-center gap-3 font-bold ${
              activeView === 'tasks' 
                ? 'bg-rose-pine/10 text-rose-pine' 
                : 'text-rose-subtle hover:text-rose-text hover:bg-rose-base/50'
            }`}
            aria-label={t.tasks}
          >
            <ListTodo size={18} /> {t.tasks}
          </button>
          <button
            onClick={() => setActiveView('stats')}
            className={`w-full px-4 py-2.5 text-sm rounded-xl transition-all flex items-center gap-3 font-bold ${
              activeView === 'stats' 
                ? 'bg-rose-pine/10 text-rose-pine' 
                : 'text-rose-subtle hover:text-rose-text hover:bg-rose-base/50'
            }`}
            aria-label={t.stats}
          >
            <BarChart2 size={18} /> {t.stats}
          </button>
        </div>

        <div className="px-6 py-2">
          <div className="h-px bg-rose-overlay w-full" />
        </div>

        <nav className="p-4 space-y-1">
          {(['all', 'active', 'completed', 'today', 'overdue', 'upcoming'] as Filter[]).map((f) => {
            const Icon = f === 'today' ? Clock : f === 'overdue' ? History : f === 'upcoming' ? CalendarClock : f === 'completed' ? CheckCircle2 : f === 'active' ? Circle : List
            return (
              <button
                key={f}
                onClick={() => { setFilter(f); setActiveView('tasks'); }}
                className={`w-full px-4 py-2.5 text-sm rounded-xl transition-all flex items-center gap-3 font-medium ${
                  filter === f && activeView === 'tasks'
                    ? 'bg-rose-iris text-rose-base shadow-lg shadow-rose-iris/20' 
                    : 'text-rose-subtle hover:text-rose-text hover:bg-rose-base/50'
                }`}
                aria-label={t[f as keyof typeof t] as string}
              >
                <Icon size={18} />
                {t[f as keyof typeof t] as string}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-rose-overlay space-y-2 shrink-0">
        <div className="flex gap-2">
          <button
            onClick={toggleLang}
            className="flex-1 p-2 rounded-xl hover:bg-rose-base/50 transition-colors border border-rose-overlay text-rose-pine flex items-center justify-center gap-2 text-xs font-bold"
            aria-label={t.toggleLang}
          >
            <Languages size={16} /> {lang.toUpperCase()}
          </button>
          <button
            onClick={toggleTheme}
            className="flex-1 p-2 rounded-xl hover:bg-rose-base/50 transition-colors border border-rose-overlay text-rose-gold flex items-center justify-center gap-2 text-xs font-bold"
            aria-label={t.toggleTheme}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            {theme.toUpperCase()}
          </button>
        </div>
      </div>
    </aside>
  )
}
