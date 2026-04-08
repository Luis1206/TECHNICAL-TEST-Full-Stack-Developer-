const TaskFilters = ({ filter, setFilter, itemsLeft, onClearCompleted }) => {
  const filters = ['All', 'Active', 'Completed'];

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-gray-800 px-6 py-4 rounded-b-xl shadow-sm border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400 gap-4 sm:gap-0">
      <span>{itemsLeft} items left</span>
      
      <div className="flex space-x-4 font-medium">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`hover:text-gray-900 dark:hover:text-gray-100 transition-colors ${
              filter === f ? 'text-primary-600 dark:text-primary-500' : ''
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
      >
        Clear Completed
      </button>
    </div>
  );
};

export default TaskFilters;
