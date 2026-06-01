import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Circle, Edit2, Trash2, X, Check, Plus, Calendar, LayoutList, Tag } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import type { Task, SubTask, Priority } from '../types'

interface TaskCardProps {
  task: Task
  t: any
  onToggle: (id: number) => void
  onRemove: (id: number) => void
  onSaveEdit: (id: number, data: Partial<Task>) => void
  onToggleSubtask: (taskId: number, subtaskId: number) => void
  onTagClick: (tag: string) => void
}

export const TaskCard = ({ task, t, onToggle, onRemove, onSaveEdit, onToggleSubtask, onTagClick }: TaskCardProps) => {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  
  // Edit states
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDesc, setEditDesc] = useState(task.description || '')
  const [editStart, setEditStart] = useState(task.startDate || '')
  const [editEnd, setEditEnd] = useState(task.endDate || '')
  const [editTags, setEditTags] = useState(task.tags.join(', '))
  const [editPriority, setEditPriority] = useState<Priority>(task.priority)
  const [editSubtasks, setEditSubtasks] = useState<SubTask[]>(task.subtasks)
  const [newSub, setNewSub] = useState('')

  const handleStartEdit = () => {
    setEditTitle(task.title)
    setEditDesc(task.description || '')
    setEditStart(task.startDate || '')
    setEditEnd(task.endDate || '')
    setEditTags(task.tags.join(', '))
    setEditPriority(task.priority)
    setEditSubtasks(task.subtasks)
    setIsEditing(true)
  }

  const handleSave = () => {
    if (editTitle.trim()) {
      onSaveEdit(task.id, {
        title: editTitle,
        description: editDesc,
        startDate: editStart,
        endDate: editEnd,
        tags: editTags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
        priority: editPriority,
        subtasks: editSubtasks
      })
      setIsEditing(false)
    }
  }

  const priorityColors = {
    low: 'text-rose-subtle bg-rose-subtle/10 border-rose-subtle/20',
    medium: 'text-rose-gold bg-rose-gold/10 border-rose-gold/20',
    high: 'text-rose-love bg-rose-love/10 border-rose-love/20'
  }

  if (isConfirmingDelete) {
    return (
      <li className="bg-rose-surface border border-rose-overlay rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col items-center justify-center gap-4 py-4 text-center">
          <div className="p-3 bg-rose-love/10 rounded-full text-rose-love"><AlertTriangle size={32} /></div>
          <p className="text-sm font-medium text-rose-text">{t.deleteConfirm.replace('{task}', task.title)}</p>
          <div className="flex gap-2 w-full">
            <button onClick={() => setIsConfirmingDelete(false)} className="flex-1 px-4 py-2 bg-rose-base border border-rose-overlay text-rose-text text-xs font-bold rounded-xl hover:bg-rose-overlay transition-colors">{t.cancel}</button>
            <button onClick={() => onRemove(task.id)} aria-label={t.confirm} className="flex-1 px-4 py-2 bg-rose-love text-rose-base text-xs font-bold rounded-xl hover:bg-rose-love/90 transition-colors shadow-lg shadow-rose-love/20">{t.confirm}</button>
          </div>
        </div>
      </li>
    )
  }

  if (isEditing) {
    return (
      <li className="bg-rose-surface border border-rose-pine/20 rounded-2xl p-5 shadow-lg ring-1 ring-rose-pine/10">
        <div className="space-y-4">
          <input type="text" placeholder={t.taskTitle} value={editTitle} onChange={(e) => setEditTitle(e.target.value)} autoFocus className="w-full px-3 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors font-bold" />
          <textarea placeholder={t.description} value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors resize-none h-24 text-sm" />
          
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.priority}</label>
            <div className="flex gap-2">
              {(['low', 'medium', 'high'] as Priority[]).map(p => (
                <button key={p} onClick={() => setEditPriority(p)} className={`flex-1 py-1.5 text-[10px] font-black uppercase rounded-lg border transition-all ${editPriority === p ? priorityColors[p] : 'border-rose-overlay text-rose-muted hover:bg-rose-base'}`}>{t[p]}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-[10px] text-rose-muted mb-1 ml-1 uppercase font-bold tracking-widest">{t.startDate}</label><input type="date" value={editStart} onChange={(e) => setEditStart(e.target.value)} className="w-full px-3 py-2 text-xs rounded-xl bg-rose-base border border-rose-muted focus:outline-none" /></div>
            <div><label className="block text-[10px] text-rose-muted mb-1 ml-1 uppercase font-bold tracking-widest">{t.endDate}</label><input type="date" value={editEnd} onChange={(e) => setEditEnd(e.target.value)} className="w-full px-3 py-2 text-xs rounded-xl bg-rose-base border border-rose-muted focus:outline-none" /></div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.subtasks}</label>
            <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
              {editSubtasks.map(s => (
                <div key={s.id} className="flex items-center gap-2 bg-rose-base p-2 rounded-lg border border-rose-overlay">
                  <button onClick={() => setEditSubtasks(editSubtasks.map(item => item.id === s.id ? { ...item, completed: !item.completed } : item))} className={s.completed ? 'text-rose-foam' : 'text-rose-muted'}>
                    {s.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                  </button>
                  <span className={`flex-1 text-xs truncate ${s.completed ? 'line-through opacity-50' : ''}`}>{s.text}</span>
                  <button onClick={() => setEditSubtasks(editSubtasks.filter(item => item.id !== s.id))} className="text-rose-love/50 hover:text-rose-love"><X size={14} /></button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={newSub} onChange={(e) => setNewSub(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), newSub.trim() && setEditSubtasks([...editSubtasks, { id: Date.now(), text: newSub, completed: false }]), setNewSub(''))} placeholder={t.addSubtask} className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-rose-base border border-rose-muted focus:outline-none" />
              <button onClick={() => { if (newSub.trim()) { setEditSubtasks([...editSubtasks, { id: Date.now(), text: newSub, completed: false }]); setNewSub(''); } }} className="p-1.5 bg-rose-pine text-rose-base rounded-lg"><Plus size={16} /></button>
            </div>
          </div>

          <input type="text" placeholder={t.tagsPlaceholder} value={editTags} onChange={(e) => setEditTags(e.target.value)} className="w-full px-3 py-2 text-xs rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />

          <div className="flex gap-2 pt-2">
            <button onClick={() => setIsEditing(false)} className="flex-1 py-2 text-xs font-bold border border-rose-overlay rounded-xl hover:bg-rose-base transition-colors">{t.cancel.toUpperCase()}</button>
            <button onClick={handleSave} aria-label={t.saveEdit} className="flex-1 py-2 text-xs font-bold bg-rose-pine text-rose-base rounded-xl hover:bg-rose-foam transition-colors shadow-lg">{t.confirm.toUpperCase()}</button>
          </div>
        </div>
      </li>
    )
  }

  return (
    <li className={`bg-rose-surface border border-rose-overlay rounded-2xl p-5 shadow-sm transition-all hover:shadow-md ${task.completed ? 'completed opacity-60' : ''}`}>
      <div className="space-y-4 h-full flex flex-col relative">
        <div className={`absolute -top-2 -right-2 px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-[0.2em] border ${priorityColors[task.priority]}`}>
          {t[task.priority]}
        </div>

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <button onClick={() => onToggle(task.id)} aria-label={task.completed ? t.uncompleteTask : t.completeTask} className={`mt-1 shrink-0 transition-all ${task.completed ? 'text-rose-foam scale-110' : 'text-rose-muted hover:text-rose-pine hover:scale-110'}`}>
              {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </button>
            <div className="min-w-0 flex-1">
              <h3 onClick={() => onToggle(task.id)} className={`text-lg font-bold leading-tight truncate cursor-pointer select-none transition-all ${task.completed ? 'line-through text-rose-muted italic' : 'text-rose-text'}`}>
                {task.title}
              </h3>
            </div>
          </div>
          <div className="flex gap-1 shrink-0">
            {!task.completed && <button onClick={handleStartEdit} aria-label={t.editTask} className="p-2 text-rose-subtle hover:bg-rose-pine/10 hover:text-rose-pine rounded-xl transition-all"><Edit2 size={18} /></button>}
            <button onClick={() => setIsConfirmingDelete(true)} aria-label={t.removeTask} className="p-2 text-rose-love hover:bg-rose-love/10 rounded-xl transition-all"><Trash2 size={18} /></button>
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
                 <button onClick={() => onToggleSubtask(task.id, s.id)} aria-label={s.completed ? t.unmarkSubtask.replace('{sub}', s.text) : t.markSubtask.replace('{sub}', s.text)} className={`shrink-0 transition-colors ${s.completed ? 'text-rose-foam' : 'text-rose-muted hover:text-rose-pine'}`}>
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
              {task.tags.map(tag => <button key={tag} onClick={() => onTagClick(tag)} className="px-2.5 py-0.5 bg-rose-overlay text-rose-subtle text-[10px] font-bold rounded-full hover:text-rose-text hover:bg-rose-muted/20 transition-all flex items-center gap-1 uppercase tracking-wider"><Tag size={10} /> {tag}</button>)}
            </div>
          )}
        </div>
      </div>
    </li>
  )
}
