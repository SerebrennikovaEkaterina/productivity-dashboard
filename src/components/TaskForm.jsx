import { Plus } from 'lucide-react';

function TaskForm({ inputValue, setInputValue, handleAddTask }) {
    return (
        <form
            onSubmit={handleAddTask}
            className={`flex flex-col gap-3 mb-6 sm:flex-row`}
          >
            <label htmlFor="task" className="sr-only">
              New task
            </label>
            <input id="task"
              type="text"
              name='task'
              value={inputValue}
              placeholder="Enter a new task..."
              onChange={(event) => setInputValue(event.target.value)}
              className="flex-1
              border
              border-gray-300
              rounded-lg
              px-4
              py-2
              placeholder:text-gray-400
              focus:outline-none
              focus:ring-2
              focus:ring-blue-400"
            />
            <button
              type="submit"
              disabled={inputValue.trim() === ''}
              className="bg-blue-500
              flex
              items-center
              justify-center
              gap-2
              text-white
              px-4
              py-2
              rounded-lg
              hover:bg-blue-600
              transition
              disabled:bg-gray-500 
              disabled:cursor-not-allowed"
            >
              <Plus size={18} />
              Add Task
            </button>
          </form>
    )
}

export default TaskForm