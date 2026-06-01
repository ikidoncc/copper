export interface SubTask {
  id: number
  text: string
  completed: boolean
}

export type Priority = 'low' | 'medium' | 'high'

export interface Task {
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

export type Filter = 'all' | 'active' | 'completed' | 'today' | 'overdue' | 'upcoming'
export type Language = 'pt' | 'en'
export type View = 'tasks' | 'stats'

export interface Stats {
  total: number
  completed: number
  pending: number
  percent: number
  topTags: { name: string; count: number }[]
}
