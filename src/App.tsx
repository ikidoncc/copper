import { useState, useEffect, useMemo } from 'react'
import { Sun, Moon, Trash2, Edit2, Check, X, AlertTriangle, Circle, CheckCircle2, Languages, Tag, Calendar, LayoutList, Search, Clock, History, CalendarClock, Plus, Menu as MenuIcon, BarChart2, ListTodo, TrendingUp, Target, List, AlertCircle, ChevronRight } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface SubTask {
  id: number
  text: string
  completed: boolean
}

type Priority = 'low' | 'medium' | 'high'

interface Task {
  id: number
  title: string
  description?: string
  startDate?: string
  endDate?: string
  completionDate?: string
  tags: string[]
  completed: boolean
  priority: Priority
  subtasks: SubTask[]
}

type Filter = 'all' | 'active' | 'completed' | 'today' | 'overdue' | 'upcoming'
type Language = 'pt' | 'en'
type View = 'tasks' | 'stats'

const translations = {
  pt: {
    title: 'Lista de Tarefas',
    placeholder: 'Adicionar nova tarefa',
    taskTitle: 'Título',
    addButton: 'Adicionar',
    all: 'Todas',
    active: 'Ativas',
    completed: 'Concluídas',
    today: 'Hoje',
    overdue: 'Atrasadas',
    upcoming: 'Próximas',
    deleteConfirm: 'Excluir "{task}"?',
    confirm: 'Confirmar',
    cancel: 'Cancelar',
    noTasks: 'Nenhuma tarefa encontrada.',
    startHint: 'Sua lista está vazia. Comece adicionando algo!',
    editTask: 'Editar tarefa',
    removeTask: 'Remover tarefa',
    completeTask: 'Concluir tarefa',
    uncompleteTask: 'Desmarcar tarefa',
    saveEdit: 'Salvar edição',
    cancelEdit: 'Cancelar edição',
    toggleTheme: 'Alternar tema',
    toggleLang: 'Alternar idioma',
    moreDetails: 'Mais detalhes',
    description: 'Descrição',
    startDate: 'Início',
    endDate: 'Término',
    tagsPlaceholder: 'Tags (separadas por vírgula)',
    clearTagFilter: 'Limpar filtro de tag',
    searchPlaceholder: 'Pesquisar...',
    newTask: 'Nova Tarefa',
    menu: 'Menu',
    stats: 'Estatísticas',
    tasks: 'Tarefas',
    statsTitle: 'Dashboard de Estatísticas',
    totalTasks: 'Total de Tarefas',
    completedLabel: 'Concluídas',
    pendingLabel: 'Pendentes',
    topTags: 'Tags Mais Usadas',
    productivity: 'Produtividade',
    priority: 'Prioridade',
    low: 'Baixa',
    medium: 'Média',
    high: 'Alta',
    subtasks: 'Sub-tarefas',
    addSubtask: 'Adicionar sub-tarefa',
    markSubtask: 'Marcar {sub} como concluída',
    unmarkSubtask: 'Desmarcar {sub}'
  },
  en: {
    title: 'TODO List',
    placeholder: 'Add new task',
    taskTitle: 'Title',
    addButton: 'Add',
    all: 'All',
    active: 'Active',
    completed: 'Completed',
    today: 'Today',
    overdue: 'Overdue',
    upcoming: 'Upcoming',
    deleteConfirm: 'Delete "{task}"?',
    confirm: 'Confirm',
    cancel: 'Cancel',
    noTasks: 'No tasks found.',
    startHint: 'Your list is empty. Start by adding something!',
    editTask: 'Edit task',
    removeTask: 'Remove task',
    completeTask: 'Complete task',
    uncompleteTask: 'Uncomplete task',
    saveEdit: 'Save edit',
    cancelEdit: 'Cancel edit',
    toggleTheme: 'Toggle theme',
    toggleLang: 'Toggle language',
    moreDetails: 'More details',
    description: 'Description',
    startDate: 'Start',
    endDate: 'End',
    tagsPlaceholder: 'Tags (comma separated)',
    clearTagFilter: 'Clear tag filter',
    searchPlaceholder: 'Search...',
    newTask: 'New Task',
    menu: 'Menu',
    stats: 'Statistics',
    tasks: 'Tasks',
    statsTitle: 'Statistics Dashboard',
    totalTasks: 'Total Tasks',
    completedLabel: 'Completed',
    pendingLabel: 'Pending',
    topTags: 'Top Tags',
    productivity: 'Productivity',
    priority: 'Priority',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    subtasks: 'Subtasks',
    addSubtask: 'Add subtask',
    markSubtask: 'Mark {sub} as completed',
    unmarkSubtask: 'Unmark {sub}'
  }
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [activeView, setActiveView] = useState<View>('tasks')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  // Create state
  const [inputValue, setInputValue] = useState('')
  const [descriptionValue, setDescriptionValue] = useState('')
  const [startDateValue, setStartDateValue] = useState('')
  const [endDateValue, setEndDateValue] = useState('')
  const [tagsValue, setTagsValue] = useState('')
  const [priorityValue, setPriorityValue] = useState<Priority>('medium')
  const [subtasksValue, setSubtasksValue] = useState<string>('')
  const [tempSubtasks, setTempSubtasks] = useState<string[]>([])
  
  const [searchValue, setSearchValue] = useState('')
  
  // Edit state
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [editingDescription, setEditingDescription] = useState('')
  const [editingStartDate, setEditingStartDate] = useState('')
  const [editingEndDate, setEditingEndDate] = useState('')
  const [editingTags, setEditingTags] = useState('')
  const [editingPriority, setEditingPriority] = useState<Priority>('medium')
  const [editingSubtasks, setEditingSubtasks] = useState<SubTask[]>([])
  const [newSubtaskEdit, setNewSubtaskEdit] = useState('')
  
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<number | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [activeTag, setActiveTag] = useState<string | null>(null)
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

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [filter, activeTag, activeView])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const toggleLang = () => {
    setLang(lang === 'pt' ? 'en' : 'pt')
  }

  const addTask = () => {
    if (inputValue.trim()) {
      const newTask: Task = {
        id: Date.now(),
        title: inputValue,
        description: descriptionValue,
        startDate: startDateValue,
        endDate: endDateValue,
        tags: tagsValue.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
        completed: false,
        priority: priorityValue,
        subtasks: tempSubtasks.map((text, index) => ({ id: Date.now() + index, text, completed: false }))
      }
      setTasks([...tasks, newTask])
      setInputValue('')
      setDescriptionValue('')
      setStartDateValue('')
      setEndDateValue('')
      setTagsValue('')
      setPriorityValue('medium')
      setTempSubtasks([])
      setIsCreateModalOpen(false)
    }
  }

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          const completed = !task.completed
          return {
            ...task,
            completed,
            completionDate: completed ? new Date().toISOString().split('T')[0] : undefined,
            // Completing main task completes all subtasks
            subtasks: task.subtasks.map(s => ({ ...s, completed }))
          }
        }
        return task
      })
    )
  }

  const toggleSubtask = (taskId: number, subtaskId: number) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: task.subtasks.map(s => s.id === subtaskId ? { ...s, completed: !s.completed } : s)
        }
      }
      return task
    }))
  }

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
    setConfirmingDeleteId(null)
  }

  const startEditing = (task: Task) => {
    setEditingId(task.id)
    setEditingTitle(task.title)
    setEditingDescription(task.description || '')
    setEditingStartDate(task.startDate || '')
    setEditingEndDate(task.endDate || '')
    setEditingTags(task.tags.join(', '))
    setEditingPriority(task.priority)
    setEditingSubtasks(task.subtasks)
  }

  const saveEdit = () => {
    if (editingTitle.trim() && editingId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId ? { 
            ...task, 
            title: editingTitle,
            description: editingDescription,
            startDate: editingStartDate,
            endDate: editingEndDate,
            tags: editingTags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
            priority: editingPriority,
            subtasks: editingSubtasks
          } : task
        )
      )
      setEditingId(null)
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const todayStr = new Date().toISOString().split('T')[0]
    
    let matchesStatus = true
    if (filter === 'active') matchesStatus = !task.completed
    else if (filter === 'completed') matchesStatus = task.completed
    else if (filter === 'today') matchesStatus = task.endDate === todayStr
    else if (filter === 'overdue') matchesStatus = !task.completed && task.endDate ? task.endDate < todayStr : false
    else if (filter === 'upcoming') matchesStatus = !task.completed && task.endDate ? task.endDate > todayStr : false
    
    const matchesTag = activeTag ? task.tags.includes(activeTag) : true
    
    const searchLower = searchValue.toLowerCase().trim()
    const matchesSearch = searchLower === '' ? true : (
      task.title.toLowerCase().includes(searchLower) ||
      (task.description || '').toLowerCase().includes(searchLower) ||
      task.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
      (task.startDate || '').includes(searchLower) ||
      (task.endDate || '').includes(searchLower) ||
      (task.completionDate || '').includes(searchLower)
    )
    
    return matchesStatus && matchesTag && matchesSearch
  })

  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter(t => t.completed).length
    const pending = total - completed
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0
    
    const tagCounts: Record<string, number> = {}
    tasks.forEach(t => {
      t.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1
      })
    })
    
    const topTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }))
      
    return { total, completed, pending, percent, topTags }
  }, [tasks])

  const priorityColors = {
    low: 'text-rose-subtle bg-rose-subtle/10 border-rose-subtle/20',
    medium: 'text-rose-gold bg-rose-gold/10 border-rose-gold/20',
    high: 'text-rose-love bg-rose-love/10 border-rose-love/20'
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-rose-base text-rose-text font-sans transition-colors duration-300 relative">
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-rose-base/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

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
            <button onClick={() => setActiveView('tasks')} className={`w-full px-4 py-2.5 text-sm rounded-xl transition-all flex items-center gap-3 font-bold ${activeView === 'tasks' ? 'bg-rose-pine/10 text-rose-pine' : 'text-rose-subtle hover:text-rose-text hover:bg-rose-base/50'}`} aria-label={t.tasks}>
              <ListTodo size={18} /> {t.tasks}
            </button>
            <button onClick={() => setActiveView('stats')} className={`w-full px-4 py-2.5 text-sm rounded-xl transition-all flex items-center gap-3 font-bold ${activeView === 'stats' ? 'bg-rose-pine/10 text-rose-pine' : 'text-rose-subtle hover:text-rose-text hover:bg-rose-base/50'}`} aria-label={t.stats}>
              <BarChart2 size={18} /> {t.stats}
            </button>
          </div>
          <div className="px-6 py-2"><div className="h-px bg-rose-overlay w-full" /></div>
          <nav className="p-4 space-y-1">
            {(['all', 'active', 'completed', 'today', 'overdue', 'upcoming'] as Filter[]).map((f) => {
              const Icon = f === 'today' ? Clock : f === 'overdue' ? History : f === 'upcoming' ? CalendarClock : f === 'completed' ? CheckCircle2 : f === 'active' ? Circle : List
              return (
                <button key={f} onClick={() => { setFilter(f); setActiveView('tasks'); }} className={`w-full px-4 py-2.5 text-sm rounded-xl transition-all flex items-center gap-3 font-medium ${filter === f && activeView === 'tasks' ? 'bg-rose-iris text-rose-base shadow-lg shadow-rose-iris/20' : 'text-rose-subtle hover:text-rose-text hover:bg-rose-base/50'}`} aria-label={t[f as keyof typeof t] as string}>
                  <Icon size={18} /> {t[f as keyof typeof t] as string}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-rose-overlay space-y-2 shrink-0">
          <div className="flex gap-2">
            <button onClick={toggleLang} className="flex-1 p-2 rounded-xl hover:bg-rose-base/50 transition-colors border border-rose-overlay text-rose-pine flex items-center justify-center gap-2 text-xs font-bold" aria-label={t.toggleLang}>
              <Languages size={16} /> {lang.toUpperCase()}
            </button>
            <button onClick={toggleTheme} className="flex-1 p-2 rounded-xl hover:bg-rose-base/50 transition-colors border border-rose-overlay text-rose-gold flex items-center justify-center gap-2 text-xs font-bold" aria-label={t.toggleTheme}>
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />} {theme.toUpperCase()}
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        {activeView === 'tasks' ? (
          <>
            <header className="p-4 lg:p-6 border-b border-rose-overlay bg-rose-base/50 backdrop-blur-md flex items-center gap-2 lg:gap-4 shrink-0">
              <button className="lg:hidden p-2 text-rose-subtle hover:bg-rose-surface rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(true)} aria-label={t.menu}><MenuIcon size={24} /></button>
              <div className="relative flex-1">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-muted"><Search size={18} /></div>
                <input type="text" placeholder={t.searchPlaceholder} value={searchValue} onChange={(e) => setSearchValue(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-rose-surface border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors text-sm shadow-sm" />
              </div>
              <button onClick={() => setIsCreateModalOpen(true)} aria-label={t.newTask} className="p-2.5 bg-rose-pine text-rose-base rounded-xl hover:bg-rose-foam transition-colors shadow-lg shadow-rose-pine/20 flex items-center gap-2 font-bold px-4 lg:px-6 shrink-0"><Plus size={20} /><span className="hidden md:inline">{t.newTask}</span></button>
            </header>

            <div className="flex-1 overflow-y-auto p-4 lg:p-6 custom-scrollbar">
              <div className="max-w-4xl mx-auto space-y-6">
                {activeTag && (
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-rose-pine/10 text-rose-pine text-xs rounded-full border border-rose-pine/20 self-start w-fit">
                    <Tag size={14} /><span className="font-bold uppercase tracking-wider">{activeTag}</span>
                    <button onClick={() => setActiveTag(null)} aria-label={t.clearTagFilter} className="hover:bg-rose-pine/20 rounded-full p-0.5"><X size={14} /></button>
                  </div>
                )}

                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredTasks.map((task) => (
                    <li key={task.id} className={`bg-rose-surface border border-rose-overlay rounded-2xl p-5 shadow-sm transition-all hover:shadow-md ${task.completed ? 'completed opacity-60' : ''}`}>
                      {confirmingDeleteId === task.id ? (
                        <div className="flex flex-col items-center justify-center gap-4 py-4 text-center">
                          <div className="p-3 bg-rose-love/10 rounded-full text-rose-love"><AlertTriangle size={32} /></div>
                          <p className="text-sm font-medium text-rose-text">{t.deleteConfirm.replace('{task}', task.title)}</p>
                          <div className="flex gap-2 w-full">
                            <button onClick={() => setConfirmingDeleteId(null)} aria-label={t.cancel} className="flex-1 px-4 py-2 bg-rose-base border border-rose-overlay text-rose-text text-xs font-bold rounded-xl hover:bg-rose-overlay transition-colors">{t.cancel}</button>
                            <button onClick={() => removeTask(task.id)} aria-label={t.confirm} className="flex-1 px-4 py-2 bg-rose-love text-rose-base text-xs font-bold rounded-xl hover:bg-rose-love/90 transition-colors shadow-lg shadow-rose-love/20">{t.confirm}</button>
                          </div>
                        </div>
                      ) : editingId === task.id ? (
                        <div className="space-y-4">
                          <input type="text" placeholder={t.taskTitle} value={editingTitle} onChange={(e) => setEditingTitle(e.target.value)} autoFocus className="w-full px-3 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors font-bold" />
                          <textarea placeholder={t.description} value={editingDescription} onChange={(e) => setEditingDescription(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors resize-none h-24 text-sm" />
                          
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.priority}</label>
                            <div className="flex gap-2">
                              {(['low', 'medium', 'high'] as Priority[]).map(p => (
                                <button key={p} onClick={() => setEditingPriority(p)} className={`flex-1 py-1.5 text-[10px] font-black uppercase rounded-lg border transition-all ${editingPriority === p ? priorityColors[p] : 'border-rose-overlay text-rose-muted hover:bg-rose-base'}`}>{t[p]}</button>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div><label className="block text-[10px] text-rose-muted mb-1 ml-1 uppercase font-bold tracking-widest">{t.startDate}</label><input type="date" value={editingStartDate} onChange={(e) => setEditingStartDate(e.target.value)} className="w-full px-3 py-2 text-xs rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors" /></div>
                            <div><label className="block text-[10px] text-rose-muted mb-1 ml-1 uppercase font-bold tracking-widest">{t.endDate}</label><input type="date" value={editingEndDate} onChange={(e) => setEditingEndDate(e.target.value)} className="w-full px-3 py-2 text-xs rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors" /></div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.subtasks}</label>
                            <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                              {editingSubtasks.map(s => (
                                <div key={s.id} className="flex items-center gap-2 bg-rose-base p-2 rounded-lg border border-rose-overlay">
                                  <button onClick={() => setEditingSubtasks(editingSubtasks.map(item => item.id === s.id ? { ...item, completed: !item.completed } : item))} className={s.completed ? 'text-rose-foam' : 'text-rose-muted'}>
                                    {s.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                                  </button>
                                  <span className={`flex-1 text-xs truncate ${s.completed ? 'line-through opacity-50' : ''}`}>{s.text}</span>
                                  <button onClick={() => setEditingSubtasks(editingSubtasks.filter(item => item.id !== s.id))} className="text-rose-love/50 hover:text-rose-love"><X size={14} /></button>
                                </div>
                              ))}
                            </div>
                            <div className="flex gap-2">
                              <input type="text" value={newSubtaskEdit} onChange={(e) => setNewSubtaskEdit(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), newSubtaskEdit.trim() && setEditingSubtasks([...editingSubtasks, { id: Date.now(), text: newSubtaskEdit, completed: false }]), setNewSubtaskEdit(''))} placeholder={t.addSubtask} className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-rose-base border border-rose-muted focus:outline-none" />
                              <button onClick={() => { if (newSubtaskEdit.trim()) { setEditingSubtasks([...editingSubtasks, { id: Date.now(), text: newSubtaskEdit, completed: false }]); setNewSubtaskEdit(''); } }} className="p-1.5 bg-rose-pine text-rose-base rounded-lg"><Plus size={16} /></button>
                            </div>
                          </div>

                          <input
                            type="text"
                            placeholder={t.tagsPlaceholder}
                            value={editingTags}
                            onChange={(e) => setEditingTags(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                          />

                          <div className="flex gap-2 pt-2">
                            <button onClick={() => setEditingId(null)} aria-label={t.cancelEdit} className="flex-1 py-2 text-xs font-bold border border-rose-overlay rounded-xl hover:bg-rose-base transition-colors">{t.cancel.toUpperCase()}</button>
                            <button onClick={saveEdit} aria-label={t.saveEdit} className="flex-1 py-2 text-xs font-bold bg-rose-pine text-rose-base rounded-xl hover:bg-rose-foam transition-colors shadow-lg">{t.confirm.toUpperCase()}</button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 h-full flex flex-col relative">
                          <div className={`absolute -top-2 -right-2 px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-[0.2em] border ${priorityColors[task.priority]}`}>
                            {t[task.priority]}
                          </div>

                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1 min-w-0">
                              <button onClick={() => toggleTask(task.id)} aria-label={task.completed ? t.uncompleteTask : t.completeTask} className={`mt-1 shrink-0 transition-all ${task.completed ? 'text-rose-foam scale-110' : 'text-rose-muted hover:text-rose-pine hover:scale-110'}`}>
                                {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                              </button>
                              <div className="min-w-0 flex-1">
                                <h3 onClick={() => toggleTask(task.id)} className={`text-lg font-bold leading-tight truncate cursor-pointer select-none transition-all ${task.completed ? 'line-through text-rose-muted italic' : 'text-rose-text'}`}>
                                  {task.title}
                                </h3>
                              </div>
                            </div>
                            <div className="flex gap-1 shrink-0">
                              {!task.completed && <button onClick={() => startEditing(task)} aria-label={t.editTask} className="p-2 text-rose-subtle hover:bg-rose-pine/10 hover:text-rose-pine rounded-xl transition-all"><Edit2 size={18} /></button>}
                              <button onClick={() => setConfirmingDeleteId(task.id)} aria-label={t.removeTask} className="p-2 text-rose-love hover:bg-rose-love/10 rounded-xl transition-all"><Trash2 size={18} /></button>
                            </div>
                          </div>

                          {task.description && (
                            <div className={`flex-1 text-sm text-rose-subtle prose prose-rose max-w-none prose-sm line-clamp-2 ${task.completed ? 'opacity-50' : ''}`}>
                              <ReactMarkdown>{task.description}</ReactMarkdown>
                            </div>
                          )}

                          {task.subtasks.length > 0 && (
                            <div className="space-y-2 py-2">
                               {task.subtasks.map(s => (
                                 <div key={s.id} className="flex items-center gap-2 group/st">
                                   <button 
                                     onClick={() => toggleSubtask(task.id, s.id)} 
                                     aria-label={s.completed ? t.unmarkSubtask.replace('{sub}', s.text) : t.markSubtask.replace('{sub}', s.text)}
                                     className={`shrink-0 transition-colors ${s.completed ? 'text-rose-foam' : 'text-rose-muted hover:text-rose-pine'}`}
                                   >
                                     {s.completed ? <Check size={14} /> : <div className="w-3.5 h-3.5 rounded border-2 border-current" />}
                                   </button>
                                   <span className={`text-xs truncate transition-all ${s.completed ? 'line-through text-rose-muted opacity-50' : 'text-rose-text'}`}>
                                     {s.text}
                                   </span>
                                 </div>
                               ))}
                            </div>
                          )}

                          <div className="pt-2 mt-auto border-t border-rose-overlay/50 space-y-3">
                            {(task.startDate || task.endDate || task.completionDate) && (
                              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-rose-muted uppercase tracking-widest font-bold">
                                {task.startDate && <span className="flex items-center gap-1"><Calendar size={12} /> {task.startDate}</span>}
                                {task.endDate && <span className={`flex items-center gap-1 ${!task.completed && task.endDate < new Date().toISOString().split('T')[0] ? 'text-rose-love font-black animate-pulse' : ''}`}><LayoutList size={12} /> {task.endDate}</span>}
                                {task.completionDate && <span className="flex items-center gap-1 text-rose-foam"><Check size={12} /> {task.completionDate}</span>}
                              </div>
                            )}

                            {task.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {task.tags.map(tag => <button key={tag} onClick={() => setActiveTag(tag)} className="px-2.5 py-0.5 bg-rose-overlay text-rose-subtle text-[10px] font-bold rounded-full hover:text-rose-text hover:bg-rose-muted/20 transition-all flex items-center gap-1 uppercase tracking-wider"><Tag size={10} /> {tag}</button>)}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
                {filteredTasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <div className="p-6 bg-rose-surface rounded-full text-rose-muted/20 border border-rose-overlay"><LayoutList size={64} /></div>
                    <p className="text-lg text-rose-muted italic max-w-xs">{tasks.length === 0 ? t.startHint : t.noTasks}</p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 lg:p-10 custom-scrollbar animate-in fade-in duration-300">
            <div className="max-w-5xl mx-auto space-y-8">
              <header className="flex items-center gap-4">
                <button className="lg:hidden p-2 text-rose-subtle hover:bg-rose-surface rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(true)} aria-label={t.menu}><MenuIcon size={24} /></button>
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
                  <h3 className="text-xl font-bold text-rose-text flex items-center gap-2"><TrendingUp size={20} className="text-rose-iris" /> {t.productivity}</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-end"><span className="text-sm font-bold text-rose-subtle uppercase tracking-wider">{t.completedLabel}</span><span className="text-2xl font-black text-rose-iris">{stats.percent}%</span></div>
                    <div className="w-full h-4 bg-rose-overlay rounded-full overflow-hidden"><div className="h-full bg-rose-iris transition-all duration-1000 ease-out" style={{ width: `${stats.percent}%` }} /></div>
                  </div>
                </div>
                <div className="bg-rose-surface p-8 rounded-2xl border border-rose-overlay shadow-sm space-y-6">
                  <h3 className="text-xl font-bold text-rose-text flex items-center gap-2"><Tag size={20} className="text-rose-pine" /> {t.topTags}</h3>
                  <div className="space-y-3">
                    {stats.topTags.length > 0 ? stats.topTags.map((tag, idx) => (
                      <div key={tag.name} className="flex items-center gap-4">
                        <span className="text-xs font-bold text-rose-muted w-4">#{idx + 1}</span>
                        <div className="flex-1 flex items-center justify-between bg-rose-base/50 p-2 px-4 rounded-xl border border-rose-overlay hover:border-rose-pine transition-all">
                          <span className="text-sm font-bold text-rose-text uppercase tracking-wide">{tag.name}</span>
                          <span className="text-xs font-black text-rose-pine bg-rose-pine/10 p-1 px-2 rounded-lg">{tag.count}</span>
                        </div>
                      </div>
                    )) : <p className="text-sm text-rose-muted italic">{t.noTasks}</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {isCreateModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-rose-base/80 backdrop-blur-sm animate-in fade-in duration-200" role="dialog" aria-modal="true">
          <div className="bg-rose-surface border border-rose-muted/20 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-6 animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh] custom-scrollbar">
            <div className="flex justify-between items-center border-b border-rose-muted/10 pb-4">
              <h2 className="text-xl font-bold text-rose-iris flex items-center gap-2"><Plus size={24} /> {t.newTask}</h2>
              <button onClick={() => setIsCreateModalOpen(false)} className="p-1 hover:bg-rose-muted/10 rounded-full transition-colors" aria-label={t.cancel}><X size={24} /></button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="modal-title">{t.taskTitle}</label>
                <input id="modal-title" type="text" placeholder={t.taskTitle} value={inputValue} onChange={(e) => setInputValue(e.target.value)} autoFocus className="w-full px-4 py-2.5 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors font-bold" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.priority}</label>
                <div className="flex gap-2">
                  {(['low', 'medium', 'high'] as Priority[]).map(p => (
                    <button key={p} onClick={() => setPriorityValue(p)} className={`flex-1 py-2 text-xs font-black uppercase rounded-xl border transition-all ${priorityValue === p ? priorityColors[p] : 'border-rose-overlay text-rose-muted hover:bg-rose-base'}`}>{t[p]}</button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-rose-subtle uppercase ml-1">{t.description}</label>
                <textarea placeholder={t.description} value={descriptionValue} onChange={(e) => setDescriptionValue(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors resize-none h-32 text-sm" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="start-date">{t.startDate}</label>
                  <input id="start-date" type="date" aria-label={t.startDate} value={startDateValue} onChange={(e) => setStartDateValue(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="end-date">{t.endDate}</label>
                  <input id="end-date" type="date" aria-label={t.endDate} value={endDateValue} onChange={(e) => setEndDateValue(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.subtasks}</label>
                <div className="space-y-2">
                  {tempSubtasks.map((st, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-rose-base p-2 rounded-lg border border-rose-overlay">
                      <span className="flex-1 text-xs truncate">{st}</span>
                      <button onClick={() => setTempSubtasks(tempSubtasks.filter((_, i) => i !== idx))} className="text-rose-love/50 hover:text-rose-love"><X size={14} /></button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input type="text" value={subtasksValue} onChange={(e) => setSubtasksValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), subtasksValue.trim() && setTempSubtasks([...tempSubtasks, subtasksValue]), setSubtasksValue(''))} placeholder={t.addSubtask} className="flex-1 px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
                  <button onClick={() => { if (subtasksValue.trim()) { setTempSubtasks([...tempSubtasks, subtasksValue]); setSubtasksValue(''); } }} aria-label={t.addSubtask} className="p-2.5 bg-rose-pine text-rose-base rounded-xl"><Plus size={20} /></button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-rose-subtle uppercase ml-1">{t.tagsPlaceholder.split(' ')[0]}</label>
                <input type="text" placeholder={t.tagsPlaceholder} value={tagsValue} onChange={(e) => setTagsValue(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
              </div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-rose-muted/10">
              <button onClick={() => setIsCreateModalOpen(false)} className="flex-1 px-4 py-2.5 border border-rose-muted text-rose-text font-bold rounded-xl hover:bg-rose-muted/10 transition-colors">{t.cancel}</button>
              <button onClick={addTask} className="flex-1 px-4 py-2.5 bg-rose-pine text-rose-base font-bold rounded-xl hover:bg-rose-foam transition-colors shadow-lg shadow-rose-pine/30">{t.addButton}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
