import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../store/slices/taskSlice';
import { Plus } from 'lucide-react';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(addTask({ 
      title: title.trim(), 
      description: description.trim(), 
      completed: false, 
      orderIndex: Math.floor(Date.now() / 1000) 
    }));
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="relative flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-transparent focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500 transition-all overflow-hidden">
        <div className="flex items-center relative">
          <div className="absolute left-6 w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full z-10" />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Create a new todo..."
            className="w-full pl-16 pr-12 py-4 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 outline-none text-lg font-medium"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="absolute right-2 p-2 text-primary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 z-10"
          >
            <Plus size={24} />
          </button>
        </div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add details (optional)"
          rows={1}
          className="w-full pl-16 pr-12 pb-4 bg-transparent text-gray-600 dark:text-gray-400 placeholder-gray-400 dark:placeholder-gray-500 outline-none text-sm resize-none"
        />
      </div>
    </form>
  );
};

export default TaskForm;

