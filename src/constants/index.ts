import { Category, Priority } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Personal', color: '#6366F1', createdAt: new Date().toISOString() },
  { id: '2', name: 'Work', color: '#8B5CF6', createdAt: new Date().toISOString() },
  { id: '3', name: 'Study', color: '#22C55E', createdAt: new Date().toISOString() },
  { id: '4', name: 'Shopping', color: '#F59E0B', createdAt: new Date().toISOString() },
  { id: '5', name: 'Health', color: '#EF4444', createdAt: new Date().toISOString() },
];

export const PRIORITY_COLORS: Record<Priority, string> = {
  Low: '#22C55E',
  Medium: '#3B82F6',
  High: '#F59E0B',
  Urgent: '#EF4444',
};

export const PRIORITY_ORDER: Record<Priority, number> = {
  Low: 1,
  Medium: 2,
  High: 3,
  Urgent: 4,
};

export const STORAGE_KEYS = {
  TASKS: 'todo_tasks',
  CATEGORIES: 'todo_categories',
  FILTERS: 'todo_filters',
  SEARCH_TERM: 'todo_search_term',
  DARK_MODE: 'todo_dark_mode',
  SORT_BY: 'todo_sort_by',
  SORT_ORDER: 'todo_sort_order',
} as const;

export const TOAST_DURATION = 3000;
