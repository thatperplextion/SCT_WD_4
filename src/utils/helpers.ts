// Utility functions for task management
import { Task } from '../types';

export const PRIORITY_COLORS = {
  Low: '#10b981',
  Medium: '#f59e0b',
  High: '#ef4444',
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const sortTasks = (tasks: Task[], sortBy: 'priority' | 'createdAt', sortOrder: 'asc' | 'desc'): Task[] => {
  const priorityOrder = { High: 3, Medium: 2, Low: 1 };

  return [...tasks].sort((a, b) => {
    let comparison = 0;

    if (sortBy === 'priority') {
      comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
    } else if (sortBy === 'createdAt') {
      comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });
};

export const filterTasks = (tasks: Task[], showCompleted: boolean): Task[] => {
  if (showCompleted) return tasks;
  return tasks.filter(task => !task.completed);
};
