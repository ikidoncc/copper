import { useState, useEffect } from 'react'
import { Sun, Moon, Trash2, Edit2, Check, X, AlertTriangle, Circle, CheckCircle2, Languages, Tag, Calendar, LayoutList, Search, Clock, History, CalendarClock, Plus } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface Task {
  id: number
  title: string
  description?: string
  startDate?: string
  endDate?: string
  completionDate?: string
  tags: string[]
  completed: boolean
}

type Filter = 'all' | 'active' | 'completed' | 'today' | 'overdue' | 'upcoming'
type Language = 'pt' | 'en'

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
    newTask: 'Nova Tarefa'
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
    newTask: 'New Task'
  }
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  
  // Create state
  const [inputValue, setInputValue] = useState('')
  const [descriptionValue, setDescriptionValue] = useState('')
  const [startDateValue, setStartDateValue] = useState('')
  const [endDateValue, setEndDateValue] = useState('')
  const [tagsValue, setTagsValue] = useState('')
  
  const [searchValue, setSearchValue] = useState('')
  
  // Edit state
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [editingDescription, setEditingDescription] = useState('')
  const [editingStartDate, setEditingStartDate] = useState('')
  const [editingEndDate, setEditingEndDate] = useState('')
  const [editingTags, setEditingTags] = useState('')
  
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
      }
      setTasks([...tasks, newTask])
      setInputValue('')
      setDescriptionValue('')
      setStartDateValue('')
      setEndDateValue('')
      setTagsValue('')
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
            completionDate: completed ? new Date().toISOString().split('T')[0] : undefined
          }
        }
        return task
      })
    )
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
            tags: editingTags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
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

  return (
    <div className="min-h-screen bg-rose-base text-rose-text p-8 font-sans transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-end gap-2 mb-4">
          <button
            onClick={toggleLang}
            className="p-2 rounded-full hover:bg-rose-surface transition-colors border border-rose-muted/20 text-rose-pine"
            aria-label={t.toggleLang}
          >
            <Languages size={20} />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-rose-surface transition-colors border border-rose-muted/20 text-rose-gold"
            aria-label={t.toggleTheme}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>

        <h1 className="text-4xl font-bold mb-8 text-center text-rose-iris tracking-tight">{t.title}</h1>
        
        <div className="flex gap-2 mb-8 items-center">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-muted">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-rose-surface border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors text-sm shadow-sm"
            />
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            aria-label={t.newTask}
            className="p-2.5 bg-rose-pine text-rose-base rounded-xl hover:bg-rose-foam transition-colors shadow-sm flex items-center gap-2 font-bold px-4"
          >
            <Plus size={20} />
            <span className="hidden sm:inline text-sm">{t.newTask}</span>
          </button>
        </div>

        <div className="flex flex-col items-center gap-4 mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {(['all', 'active', 'completed', 'today', 'overdue', 'upcoming'] as Filter[]).map((f) => {
              const Icon = f === 'today' ? Clock : f === 'overdue' ? History : f === 'upcoming' ? CalendarClock : LayoutList
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 text-xs rounded-full transition-colors flex items-center gap-2 ${
                    filter === f 
                      ? 'bg-rose-iris text-rose-base' 
                      : 'bg-rose-surface text-rose-subtle hover:text-rose-text border border-rose-muted/20 shadow-sm'
                  }`}
                  aria-label={t[f as keyof typeof t] as string}
                >
                  {f !== 'all' && f !== 'active' && f !== 'completed' && <Icon size={14} />}
                  {t[f as keyof typeof t] as string}
                </button>
              )
            })}
          </div>

          {activeTag && (
            <div className="flex items-center gap-2 px-3 py-1 bg-rose-pine/10 text-rose-pine text-xs rounded-full border border-rose-pine/20">
              <Tag size={12} />
              <span>{activeTag}</span>
              <button onClick={() => setActiveTag(null)} aria-label={t.clearTagFilter}>
                <X size={12} />
              </button>
            </div>
          )}
        </div>

        <ul className="space-y-4">
          {filteredTasks.map((task) => (
            <li 
              key={task.id} 
              className={`bg-rose-surface border border-rose-overlay rounded-xl p-4 shadow-sm transition-all ${
                task.completed ? 'completed opacity-60' : ''
              }`}
            >
              {confirmingDeleteId === task.id ? (
                <div className="flex items-center justify-between gap-4 py-2">
                  <span className="text-sm font-medium text-rose-love flex items-center gap-2">
                    <AlertTriangle size={18} /> {t.deleteConfirm.replace('{task}', task.title)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => removeTask(task.id)}
                      aria-label={t.confirm}
                      className="px-4 py-1.5 bg-rose-love text-rose-base text-xs font-bold rounded-lg hover:bg-rose-love/90 transition-colors"
                    >
                      {t.confirm}
                    </button>
                    <button
                      onClick={() => setConfirmingDeleteId(null)}
                      aria-label={t.cancel}
                      className="px-4 py-1.5 bg-rose-muted/20 text-rose-text text-xs font-bold rounded-lg hover:bg-rose-muted/30 transition-colors"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </div>
              ) : editingId === task.id ? (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={t.taskTitle}
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      autoFocus
                      className="flex-1 px-3 py-2 rounded-lg bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                    />
                    <button onClick={saveEdit} aria-label={t.saveEdit} className="p-2 text-rose-pine hover:bg-rose-pine/10 rounded-lg">
                      <Check size={20} />
                    </button>
                    <button onClick={() => setEditingId(null)} aria-label={t.cancelEdit} className="p-2 text-rose-love hover:bg-rose-love/10 rounded-lg">
                      <X size={20} />
                    </button>
                  </div>
                  <textarea
                    placeholder={t.description}
                    value={editingDescription}
                    onChange={(e) => setEditingDescription(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors resize-none h-20 text-sm"
                  />
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-[10px] text-rose-muted mb-1 ml-1 uppercase font-bold" htmlFor="edit-start-date">{t.startDate}</label>
                      <input
                        id="edit-start-date"
                        type="date"
                        value={editingStartDate}
                        onChange={(e) => setEditingStartDate(e.target.value)}
                        className="w-full px-3 py-1.5 text-sm rounded-lg bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[10px] text-rose-muted mb-1 ml-1 uppercase font-bold" htmlFor="edit-end-date">{t.endDate}</label>
                      <input
                        id="edit-end-date"
                        type="date"
                        value={editingEndDate}
                        onChange={(e) => setEditingEndDate(e.target.value)}
                        className="w-full px-3 py-1.5 text-sm rounded-lg bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder={t.tagsPlaceholder}
                    value={editingTags}
                    onChange={(e) => setEditingTags(e.target.value)}
                    className="w-full px-3 py-1.5 text-sm rounded-lg bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <button
                        onClick={() => toggleTask(task.id)}
                        aria-label={task.completed ? t.uncompleteTask : t.completeTask}
                        className={`mt-1 shrink-0 transition-colors ${
                          task.completed ? 'text-rose-foam' : 'text-rose-muted hover:text-rose-pine'
                        }`}
                      >
                        {task.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                      </button>
                      <div className="min-w-0 flex-1">
                        <h3 
                          onClick={() => toggleTask(task.id)}
                          className={`text-lg font-semibold truncate cursor-pointer select-none transition-all ${
                            task.completed ? 'line-through text-rose-muted' : ''
                          }`}
                        >
                          {task.title}
                        </h3>
                        {task.description && (
                          <div className={`text-sm text-rose-subtle mt-1 prose prose-rose max-w-none prose-sm ${task.completed ? 'line-through opacity-50' : ''}`}>
                            <ReactMarkdown>{task.description}</ReactMarkdown>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      {!task.completed && (
                        <button onClick={() => startEditing(task)} aria-label={t.editTask} className="p-2 text-rose-subtle hover:bg-rose-subtle/10 rounded-lg transition-colors">
                          <Edit2 size={18} />
                        </button>
                      )}
                      <button onClick={() => setConfirmingDeleteId(task.id)} aria-label={t.removeTask} className="p-2 text-rose-love hover:bg-rose-love/10 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {(task.startDate || task.endDate || task.completionDate) && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-rose-muted uppercase tracking-wider font-bold">
                      {task.startDate && (
                        <span className="flex items-center gap-1"><Calendar size={12} /> {task.startDate}</span>
                      )}
                      {task.endDate && (
                        <span className={`flex items-center gap-1 ${!task.completed && task.endDate < new Date().toISOString().split('T')[0] ? 'text-rose-love' : ''}`}>
                          <LayoutList size={12} /> {task.endDate}
                        </span>
                      )}
                      {task.completionDate && (
                        <span className="flex items-center gap-1 text-rose-foam"><Check size={12} /> {task.completionDate}</span>
                      )}
                    </div>
                  )}

                  {task.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {task.tags.map(tag => (
                        <button
                          key={tag}
                          onClick={() => setActiveTag(tag)}
                          className="px-2 py-0.5 bg-rose-overlay text-rose-subtle text-[10px] font-bold rounded hover:text-rose-text transition-colors flex items-center gap-1"
                        >
                          <Tag size={10} /> {tag}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
        
        {filteredTasks.length === 0 && (
          <p className="text-center text-rose-muted mt-8 italic">
            {tasks.length === 0 ? t.startHint : t.noTasks}
          </p>
        )}
      </div>

      {/* CREATE TASK MODAL */}
      {isCreateModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rose-base/80 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-rose-surface border border-rose-muted/20 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-rose-muted/10 pb-4">
              <h2 className="text-xl font-bold text-rose-iris flex items-center gap-2">
                <Plus size={24} /> {t.newTask}
              </h2>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 hover:bg-rose-muted/10 rounded-full transition-colors"
                aria-label={t.cancel}
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="modal-title">{t.taskTitle}</label>
                <input
                  id="modal-title"
                  type="text"
                  placeholder={t.taskTitle}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  autoFocus
                  className="w-full px-4 py-2.5 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-rose-subtle uppercase ml-1">{t.description}</label>
                <textarea
                  placeholder={t.description}
                  value={descriptionValue}
                  onChange={(e) => setDescriptionValue(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors resize-none h-32"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="start-date">{t.startDate}</label>
                  <input
                    id="start-date"
                    type="date"
                    aria-label={t.startDate}
                    value={startDateValue}
                    onChange={(e) => setStartDateValue(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="end-date">{t.endDate}</label>
                  <input
                    id="end-date"
                    type="date"
                    aria-label={t.endDate}
                    value={endDateValue}
                    onChange={(e) => setEndDateValue(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-rose-subtle uppercase ml-1">{t.tagsPlaceholder.split(' ')[0]}</label>
                <input
                  type="text"
                  placeholder={t.tagsPlaceholder}
                  value={tagsValue}
                  onChange={(e) => setTagsValue(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-rose-muted/10">
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="flex-1 px-4 py-2.5 border border-rose-muted text-rose-text font-bold rounded-xl hover:bg-rose-muted/10 transition-colors"
              >
                {t.cancel}
              </button>
              <button
                onClick={addTask}
                className="flex-1 px-4 py-2.5 bg-rose-pine text-rose-base font-bold rounded-xl hover:bg-rose-foam transition-colors shadow-lg"
              >
                {t.addButton}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
