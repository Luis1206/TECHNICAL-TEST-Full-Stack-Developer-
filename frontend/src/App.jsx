import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, deleteTask } from './store/slices/taskSlice';
import Layout from './components/Layout';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilters from './components/TaskFilters';

function App() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.tasks);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTasks());
    }
  }, [status, dispatch]);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'Active':
        return items.filter((t) => !t.completed);
      case 'Completed':
        return items.filter((t) => t.completed);
      default:
        return items;
    }
  }, [items, filter]);

  const itemsLeft = items.filter((t) => !t.completed).length;

  const handleClearCompleted = () => {
    const completedTasks = items.filter((t) => t.completed);
    completedTasks.forEach((t) => {
      dispatch(deleteTask(t.id));
    });
  };

  return (
    <Layout>
      <TaskForm />
      
      {status === 'loading' && items.length === 0 ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
        </div>
      ) : status === 'failed' ? (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-center">
          Failed to load tasks. {error}
        </div>
      ) : (
        <div className="shadow-2xl shadow-primary-500/5 dark:shadow-none">
          <TaskList tasks={filteredTasks} />
          <TaskFilters
            filter={filter}
            setFilter={setFilter}
            itemsLeft={itemsLeft}
            onClearCompleted={handleClearCompleted}
          />
        </div>
      )}
    </Layout>
  );
}

export default App;
