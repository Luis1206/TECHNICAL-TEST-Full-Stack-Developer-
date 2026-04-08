import { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, X, GripVertical, Edit2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { updateTask, deleteTask } from '../store/slices/taskSlice';

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const inputRef = useRef(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleToggle = () => {
    dispatch(updateTask({ id: task.id, task: { ...task, completed: !task.completed } }));
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleSaveEdit = () => {
    if (editTitle.trim() && (editTitle !== task.title || editDescription !== task.description)) {
      dispatch(updateTask({ 
        id: task.id, 
        task: { 
          ...task, 
          title: editTitle.trim(),
          description: editDescription.trim() 
        } 
      }));
    } else {
      setEditTitle(task.title);
      setEditDescription(task.description || '');
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSaveEdit();
    if (e.key === 'Escape') {
      setEditTitle(task.title);
      setEditDescription(task.description || '');
      setIsEditing(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-start gap-4 p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 last:border-b-0 ${isEditing ? 'ring-2 ring-inset ring-primary-500' : ''}`}
    >
      <div
        {...attributes}
        {...listeners}
        className="mt-1 cursor-grab text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
        aria-label="Drag to reorder task"
      >
        <GripVertical size={20} />
      </div>

      <button
        onClick={handleToggle}
        disabled={isEditing}
        aria-label={task.completed ? "Mark task as incomplete" : "Mark task as completed"}
        className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
          task.completed
            ? 'bg-primary-500 border-primary-500 text-white'
            : 'border-gray-300 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500'
        } disabled:opacity-50`}
      >
        {task.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="flex-1 flex flex-col min-w-0">
        {isEditing ? (
          <>
            <input
              ref={inputRef}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Edit task title"
              className="w-full bg-transparent text-gray-900 dark:text-gray-100 font-medium outline-none px-2 py-1 mb-1 border-b border-gray-200 dark:border-gray-700 focus:border-primary-500"
              placeholder="Task title"
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') handleKeyDown(e);
              }}
              rows={2}
              aria-label="Edit task description"
              className="w-full bg-transparent text-gray-600 dark:text-gray-400 text-sm outline-none px-2 py-1 resize-none"
              placeholder="Task description (optional)"
            />
            <div className="flex justify-end gap-2 mt-2">
              <button onClick={() => setIsEditing(false)} aria-label="Cancel editing" className="text-sm px-3 py-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">Cancel</button>
              <button onClick={handleSaveEdit} aria-label="Save task changes" className="text-sm px-3 py-1 bg-primary-500 text-white hover:bg-primary-600 rounded shadow-sm transition-colors">Save</button>
            </div>
          </>
        ) : (
          <>
            <span
              onDoubleClick={() => setIsEditing(true)}
              className={`text-gray-900 dark:text-gray-100 font-medium transition-all break-words cursor-text ${
                task.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
              }`}
            >
              {task.title}
            </span>
            {task.description && (
              <span 
                onDoubleClick={() => setIsEditing(true)}
                className={`text-sm mt-1 break-words cursor-text ${
                  task.completed ? 'text-gray-400 dark:text-gray-500 line-through opacity-70' : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {task.description}
              </span>
            )}
          </>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-1 text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            aria-label="Edit task"
            title="Edit"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={handleDelete}
            className="p-1 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            aria-label="Delete task"
            title="Delete"
          >
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskItem;

