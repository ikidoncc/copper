import { useState, useEffect } from 'react'
import { Sun, Moon, Trash2, Edit2, Check, X, AlertTriangle, Circle, CheckCircle2, Languages } from 'lucide-react'

interface Task {
  id: number
  text: string
  completed: boolean
}

type Filter = 'all' | 'active' | 'completed'
type Language = 'pt' | 'en'

const translations = {
  pt: {
    title: 'Lista de Tarefas',
    placeholder: 'Adicionar nova tarefa',
    addButton: 'Adicionar',
    all: 'Todas',
    active: 'Ativas',
    completed: 'Concluídas',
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
    toggleLang: 'Alternar idioma'
  },
  en: {
    title: 'TODO List',
    placeholder: 'Add new task',
    addButton: 'Add',
    all: 'All',
    active: 'Active',
    completed: 'Completed',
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
    toggleLang: 'Toggle language'
  }
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingValue, setEditingValue] = useState('')
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<number | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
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
        text: inputValue,
        completed: false,
      }
      setTasks([...tasks, newTask])
      setInputValue('')
    }
  }

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
    setConfirmingDeleteId(null)
  }

  const startEditing = (task: Task) => {
    setEditingId(task.id)
    setEditingValue(task.text)
  }

  const saveEdit = () => {
    if (editingValue.trim() && editingId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId ? { ...task, text: editingValue } : task
        )
      )
      setEditingId(null)
      setEditingValue('')
    }
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className="min-h-screen bg-rose-base text-rose-text p-8 font-sans transition-colors duration-300">
      <div className="max-w-md mx-auto">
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
        
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder={t.placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            className="flex-1 px-4 py-2 rounded-lg bg-rose-surface border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
          />
          <button 
            onClick={addTask}
            className="px-6 py-2 bg-rose-pine text-rose-base font-semibold rounded-lg hover:bg-rose-foam transition-colors flex items-center gap-2"
          >
            {t.addButton}
          </button>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {(['all', 'active', 'completed'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1 text-sm rounded-full transition-colors ${
                filter === f 
                  ? 'bg-rose-iris text-rose-base' 
                  : 'bg-rose-surface text-rose-subtle hover:text-rose-text border border-rose-muted/20'
              }`}
              aria-label={t[f as keyof typeof t] as string}
            >
              {t[f as keyof typeof t] as string}
            </button>
          ))}
        </div>

        <ul className="space-y-3">
          {filteredTasks.map((task) => (
            <li 
              key={task.id} 
              className={`flex items-center justify-between p-4 rounded-lg bg-rose-surface border border-rose-overlay group transition-all ${
                task.completed ? 'completed opacity-60' : ''
              }`}
            >
              {confirmingDeleteId === task.id ? (
                <div className="flex flex-1 items-center justify-between gap-4">
                  <span className="text-sm font-medium text-rose-love truncate">
                    {t.deleteConfirm.replace('{task}', task.text)}
                  </span>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => removeTask(task.id)}
                      aria-label={t.confirm}
                      className="px-3 py-1 bg-rose-love text-rose-base text-xs rounded hover:bg-rose-love/90 transition-colors"
                    >
                      {t.confirm}
                    </button>
                    <button
                      onClick={() => setConfirmingDeleteId(null)}
                      aria-label={t.cancel}
                      className="px-3 py-1 bg-rose-muted/20 text-rose-text text-xs rounded hover:bg-rose-muted/30 transition-colors"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </div>
              ) : editingId === task.id ? (
                <div className="flex flex-1 gap-2 items-center">
                  <input
                    type="text"
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                    autoFocus
                    className="flex-1 px-2 py-1 rounded bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors"
                  />
                  <button
                    onClick={saveEdit}
                    aria-label={t.saveEdit}
                    className="p-1 text-rose-pine hover:bg-rose-pine/10 rounded"
                  >
                    <Check size={18} />
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(null)
                      setEditingValue('')
                    }}
                    aria-label={t.cancelEdit}
                    className="p-1 text-rose-love hover:bg-rose-love/10 rounded"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 flex-1 overflow-hidden">
                    <button
                      onClick={() => toggleTask(task.id)}
                      aria-label={task.completed ? t.uncompleteTask : t.completeTask}
                      className={`shrink-0 transition-colors ${
                        task.completed ? 'text-rose-foam' : 'text-rose-muted hover:text-rose-pine'
                      }`}
                    >
                      {task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                    </button>
                    <span 
                      onClick={() => toggleTask(task.id)}
                      className={`truncate cursor-pointer select-none transition-all ${
                        task.completed ? 'line-through text-rose-muted' : ''
                      }`}
                    >
                      {task.text}
                    </span>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    {!task.completed && (
                      <button 
                        onClick={() => startEditing(task)}
                        aria-label={t.editTask}
                        className="p-2 text-rose-subtle hover:bg-rose-subtle/10 rounded transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                    )}
                    <button 
                      onClick={() => setConfirmingDeleteId(task.id)}
                      aria-label={t.removeTask}
                      className="p-2 text-rose-love hover:bg-rose-love/10 rounded transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </>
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
    </div>
  )
}

export default App
