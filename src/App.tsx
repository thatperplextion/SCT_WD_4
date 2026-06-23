// Main App component - Simple To-Do Application
import { useState } from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';
import { TaskForm } from './components/TaskForm';
import { TaskCard } from './components/TaskCard';
import { ToastContainer } from './components/Toast';
import { useTasks } from './hooks/useTasks';
import { useToast } from './hooks/useToast';
import { Task } from './types';
import { sortTasks, filterTasks } from './utils/helpers';

function App() {
  const { tasks, addTask, deleteTask, toggleComplete } = useTasks();
  const { toasts, addToast, removeToast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);
  const [sortBy, setSortBy] = useState<'priority' | 'createdAt'>('priority');

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    addTask(taskData);
    addToast('Task added!', 'success');
    setIsFormOpen(false);
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    addToast('Task deleted', 'info');
  };

  const handleToggleComplete = (id: string) => {
    toggleComplete(id);
  };

  const filteredTasks = filterTasks(tasks, showCompleted);
  const sortedTasks = sortTasks(filteredTasks, sortBy, 'desc');

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
            Focus
          </h1>
          <p className="text-purple-300/70">Simple task management</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-purple-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/30 rounded-xl flex items-center justify-center">
                <Plus size={20} className="text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{activeCount}</p>
                <p className="text-xs text-purple-300">Active</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-purple-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/30 rounded-xl flex items-center justify-center">
                <CheckCircle2 size={20} className="text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{completedCount}</p>
                <p className="text-xs text-purple-300">Done</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Add Task
          </button>
          <button
            onClick={() => setShowCompleted(!showCompleted)}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              showCompleted
                ? 'bg-purple-500 text-white'
                : 'bg-white/10 text-purple-300 hover:bg-white/20'
            }`}
          >
            {showCompleted ? 'Hide Done' : 'Show Done'}
          </button>
        </div>

        {/* Sort */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setSortBy('priority')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              sortBy === 'priority'
                ? 'bg-purple-500 text-white'
                : 'bg-white/10 text-purple-300 hover:bg-white/20'
            }`}
          >
            By Priority
          </button>
          <button
            onClick={() => setSortBy('createdAt')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              sortBy === 'createdAt'
                ? 'bg-purple-500 text-white'
                : 'bg-white/10 text-purple-300 hover:bg-white/20'
            }`}
          >
            By Date
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {sortedTasks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-purple-300 text-lg">No tasks yet</p>
              <p className="text-purple-300/60 text-sm mt-2">Add your first task to get started</p>
            </div>
          ) : (
            sortedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </div>
      </div>

      {isFormOpen && (
        <TaskForm
          onSubmit={handleAddTask}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;
