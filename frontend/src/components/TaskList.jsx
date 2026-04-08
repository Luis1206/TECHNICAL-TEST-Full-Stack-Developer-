import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useDispatch } from 'react-redux';
import { reorderTasks } from '../store/slices/taskSlice';
import TaskItem from './TaskItem';

const TaskList = ({ tasks }) => {
  const dispatch = useDispatch();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex((t) => t.id === active.id);
      const newIndex = tasks.findIndex((t) => t.id === over.id);

      const reorderedItems = arrayMove(tasks, oldIndex, newIndex).map(
        (task, index) => ({
          ...task,
          orderIndex: index,
        })
      );

      // Optimistically dispatch the state, the thunk will hit the API
      dispatch(reorderTasks(reorderedItems));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-t-xl shadow-sm border border-b-0 border-gray-200 dark:border-gray-700 overflow-hidden">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
          {tasks.length === 0 && (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400">
              No tasks found.
            </div>
          )}
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default TaskList;
