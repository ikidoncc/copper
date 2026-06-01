import { useState, useMemo } from 'react'
import type { Task, SubTask, Priority, Filter, Stats } from '../types'

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<Filter>('all')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [searchValue, setSearchValue] = useState('')

  const addTask = (taskData: Omit<Task, 'id' | 'completed' | 'completionDate'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now(),
      completed: false,
    }
    setTasks(prev => [...prev, newTask])
  }

  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map((task) => {
        if (task.id === id) {
          const completed = !task.completed
          return {
            ...task,
            completed,
            completionDate: completed ? new Date().toISOString().split('T')[0] : undefined,
            subtasks: task.subtasks.map(s => ({ ...s, completed }))
          }
        }
        return task
      })
    )
  }

  const toggleSubtask = (taskId: number, subtaskId: number) => {
    setTasks(prev => prev.map(task => {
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
    setTasks(prev => prev.filter((task) => task.id !== id))
  }

  const saveEdit = (id: number, updatedData: Partial<Task>) => {
    setTasks(prev =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedData } : task))
    )
  }

  const filteredTasks = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0]
    
    return tasks.filter((task) => {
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
  }, [tasks, filter, activeTag, searchValue])

  const stats: Stats = useMemo(() => {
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

  return {
    tasks,
    filter,
    setFilter,
    activeTag,
    setActiveTag,
    searchValue,
    setSearchValue,
    addTask,
    toggleTask,
    toggleSubtask,
    removeTask,
    saveEdit,
    filteredTasks,
    stats
  }
}
