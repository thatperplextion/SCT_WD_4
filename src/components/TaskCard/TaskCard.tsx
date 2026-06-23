// TaskCard component for displaying individual tasks
import { Check, Trash2 } from 'lucide-react';
import { Task } from '../../types';
import { PRIORITY_COLORS } from '../../utils/helpers';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskCard = ({ task, onToggleComplete, onDelete }: TaskCardProps) => {
  const priorityColor = PRIORITY_COLORS[task.priority];

  return (
    <div
      className={`group relative p-4 rounded-2xl transition-all duration-300 ${
        task.completed
          ? 'bg-white/5 opacity-60'
          : 'bg-gradient-to-br from-purple-800/40 to-indigo-800/40 hover:from-purple-700/50 hover:to-indigo-700/50'
      } border border-purple-500/20 hover:border-purple-500/40`}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
            task.completed
              ? 'bg-green-500 border-green-500'
              : 'border-purple-400 hover:border-purple-300'
          }`}
        >
          {task.completed && <Check size={16} className="text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <p
            className={`text-lg font-medium ${
              task.completed ? 'line-through text-purple-300' : 'text-white'
            }`}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span
              className="text-xs px-2 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${priorityColor}30`, color: priorityColor }}
            >
              {task.priority}
            </span>
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 p-2 text-purple-400 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};
