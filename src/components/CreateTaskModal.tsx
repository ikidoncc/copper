import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import type { Priority, Task } from '../types'

interface CreateTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (task: Omit<Task, 'id' | 'completed' | 'completionDate'>) => void
  t: any
}

export const CreateTaskModal = ({ isOpen, onClose, onAdd, t }: CreateTaskModalProps) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [tags, setTags] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [subtasks, setSubtasks] = useState<string[]>([])
  const [newSubtask, setNewSubtask] = useState('')

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      setSubtasks([...subtasks, newSubtask.trim()])
      setNewSubtask('')
    }
  }

  const handleSubmit = () => {
    if (title.trim()) {
      onAdd({
        title,
        description,
        startDate,
        endDate,
        tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
        priority,
        subtasks: subtasks.map((text, idx) => ({ id: Date.now() + idx, text, completed: false }))
      })
      setTitle('')
      setDescription('')
      setStartDate('')
      setEndDate('')
      setTags('')
      setPriority('medium')
      setSubtasks([])
      onClose()
    }
  }

  const priorityColors = {
    low: 'text-rose-subtle bg-rose-subtle/10 border-rose-subtle/20',
    medium: 'text-rose-gold bg-rose-gold/10 border-rose-gold/20',
    high: 'text-rose-love bg-rose-love/10 border-rose-love/20'
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-rose-base/80 backdrop-blur-sm animate-in fade-in duration-200" role="dialog" aria-modal="true">
      <div className="bg-rose-surface border border-rose-muted/20 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-6 animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh] custom-scrollbar">
        <div className="flex justify-between items-center border-b border-rose-muted/10 pb-4">
          <h2 className="text-xl font-bold text-rose-iris flex items-center gap-2"><Plus size={24} /> {t.newTask}</h2>
          <button onClick={onClose} className="p-1 hover:bg-rose-muted/10 rounded-full transition-colors" aria-label={t.cancel}><X size={24} /></button>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="modal-title">{t.taskTitle}</label>
            <input id="modal-title" type="text" placeholder={t.taskTitle} value={title} onChange={(e) => setTitle(e.target.value)} autoFocus className="w-full px-4 py-2.5 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors font-bold" />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.priority}</label>
            <div className="flex gap-2">
              {(['low', 'medium', 'high'] as Priority[]).map(p => (
                <button key={p} onClick={() => setPriority(p)} className={`flex-1 py-2 text-xs font-black uppercase rounded-xl border transition-all ${priority === p ? priorityColors[p] : 'border-rose-overlay text-rose-muted hover:bg-rose-base'}`}>{t[p]}</button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-rose-subtle uppercase ml-1">{t.description}</label>
            <textarea placeholder={t.description} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-rose-base border border-rose-muted focus:outline-none focus:border-rose-pine transition-colors resize-none h-32 text-sm" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="start-date">{t.startDate}</label>
              <input id="start-date" type="date" aria-label={t.startDate} value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-rose-subtle uppercase ml-1" htmlFor="end-date">{t.endDate}</label>
              <input id="end-date" type="date" aria-label={t.endDate} value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-rose-muted ml-1">{t.subtasks}</label>
            <div className="space-y-2">
              {subtasks.map((st, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-rose-base p-2 rounded-lg border border-rose-overlay">
                  <span className="flex-1 text-xs truncate">{st}</span>
                  <button onClick={() => setSubtasks(subtasks.filter((_, i) => i !== idx))} className="text-rose-love/50 hover:text-rose-love"><X size={14} /></button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={newSubtask} onChange={(e) => setNewSubtask(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubtask())} placeholder={t.addSubtask} className="flex-1 px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
              <button onClick={handleAddSubtask} aria-label={t.addSubtask} className="p-2.5 bg-rose-pine text-rose-base rounded-xl"><Plus size={20} /></button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-rose-subtle uppercase ml-1">Tags</label>
            <input type="text" placeholder={t.tagsPlaceholder} value={tags} onChange={(e) => setTags(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-rose-base border border-rose-muted focus:outline-none" />
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-rose-muted/10">
          <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-rose-muted text-rose-text font-bold rounded-xl hover:bg-rose-muted/10 transition-colors">{t.cancel}</button>
          <button onClick={handleSubmit} className="flex-1 px-4 py-2.5 bg-rose-pine text-rose-base font-bold rounded-xl hover:bg-rose-foam transition-colors shadow-lg shadow-rose-pine/30">{t.addButton}</button>
        </div>
      </div>
    </div>
  )
}
