import { useState, useEffect } from 'react'
import { LayoutList } from 'lucide-react'

// Modular components
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { TaskCard } from './components/TaskCard'
import { CreateTaskModal } from './components/CreateTaskModal'
import { StatsDashboard } from './components/StatsDashboard'

// Hooks and Utils
import { useTasks } from './hooks/useTasks'
import { translations } from './utils/translations'
import type { Language, View } from './types'

function App() {
  const {
    filter, setFilter,
    activeTag, setActiveTag,
    searchValue, setSearchValue,
    addTask, toggleTask, toggleSubtask, removeTask, saveEdit,
    filteredTasks, stats, tasks
  } = useTasks()

  const [activeView, setActiveView] = useState<View>('tasks')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [lang, setLang] = useState<Language>('pt')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'light'
  })

  const t = translations[lang]

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  }, [theme])

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light')
  const toggleLang = () => setLang(lang === 'pt' ? 'en' : 'pt')

  return (
    <div className="flex h-screen w-full overflow-hidden bg-rose-base text-rose-text font-sans transition-colors duration-300 relative">
      <Sidebar 
        t={t}
        filter={filter}
        setFilter={setFilter}
        activeView={activeView}
        setActiveView={setActiveView}
        lang={lang}
        toggleLang={toggleLang}
        theme={theme}
        toggleTheme={toggleTheme}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        {activeView === 'tasks' ? (
          <>
            <Header 
              t={t}
              searchValue={searchValue}
              setSearchValue={setSearchValue}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
              setIsCreateModalOpen={setIsCreateModalOpen}
            />

            <div className="flex-1 overflow-y-auto p-4 lg:p-6 custom-scrollbar">
              <div className="max-w-4xl mx-auto space-y-6">
                {activeTag && (
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-rose-pine/10 text-rose-pine text-xs rounded-full border border-rose-pine/20 self-start w-fit">
                    <span className="font-bold uppercase tracking-wider">{activeTag}</span>
                    <button onClick={() => setActiveTag(null)} aria-label={t.clearTagFilter}>
                      <LayoutList size={14} />
                    </button>
                  </div>
                )}

                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredTasks.map((task) => (
                    <TaskCard 
                      key={task.id}
                      task={task}
                      t={t}
                      onToggle={toggleTask}
                      onRemove={removeTask}
                      onSaveEdit={saveEdit}
                      onToggleSubtask={toggleSubtask}
                      onTagClick={setActiveTag}
                    />
                  ))}
                </ul>
                
                {filteredTasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <div className="p-6 bg-rose-surface rounded-full text-rose-muted/20 border border-rose-overlay">
                      <LayoutList size={64} />
                    </div>
                    <p className="text-lg text-rose-muted italic max-w-xs">
                      {tasks.length === 0 ? t.startHint : t.noTasks}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <StatsDashboard 
            stats={stats}
            t={t}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
        )}
      </main>

      <CreateTaskModal 
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onAdd={addTask}
        t={t}
      />
    </div>
  )
}

export default App
