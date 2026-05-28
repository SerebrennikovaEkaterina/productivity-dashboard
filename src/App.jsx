import WelcomeMessage from './components/WelcomeMessage';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm'
import { useState, useEffect } from 'react';
import { ListTodo, CheckCheck, ClipboardCheck } from 'lucide-react';
import EmptyState from './components/EmptyState';


function App() {

  // 1. Инициализируем стейт данными из localStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [{
      id: 1,
      title: 'Learn React',
      completed: false,
    },
    {
      id: 2,
      title: 'Build dashboard',
      completed: false,
    },];
  });

  // 2. Сохраняем данные в localStorage при каждом изменении tasks
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const user = {
    name: 'Cathy',
    taskCount: tasks.length,
  };

  const [inputValue, setInputValue] = useState('');

  const handleToggleTask = (taskId) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            completed: !task.completed,
          }
        }

        return task
      })
    )
  }

  const handleAddTask = function handleAddTask(event) {
    event.preventDefault()

    if (!inputValue.trim()) return

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: inputValue,
        completed: false,
      },
    ])
    setInputValue('')
  }

  

  const handleEditTask = (taskId, newTitle) => {
    setTasks(
      tasks.map(task => {
        if (task.id === taskId) {
          return {
            ...task,
            title: newTitle,
          }
        }
        return task
      })
    )
  }


  const handleDeleteTask = (taskId) => {
    setTasks(
      tasks.filter((task) => {
        return task.id !== taskId
      })
    )
  }

  const completedTasks = tasks.filter((task) => {
    return task.completed
  })

  const activeTasks = tasks.filter((task) => {
    return !task.completed
  })

  const activeTasksCount = activeTasks.length

  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md p-4">
        <h1 className="text-4xl font-semibold text-blue-500 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }} >Productivity Dashboard </h1>
        <WelcomeMessage userName={user.name} activeTasksCount={activeTasksCount} />
        <div className="flex items-center gap-8 mb-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`
            flex
            items-center
            gap-2
            px-4
            py-2
            border-b-2
            transition
            ${activeTab === 'all'
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-gray-500 hover:text-gray-700'
              }
            `}
          >
            <ListTodo size={18} />
            <span>All tasks</span>
          </button>

          <button
            onClick={() => setActiveTab('completed')}
            className={`
            flex
            items-center
            gap-4
            px-4
            py-2
            border-b-2
            transition
              ${activeTab === 'completed'
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-gray-500 hover:text-gray-700'
              }
            `}
          >
            <CheckCheck size={18} />

            <span>Completed tasks</span>
          </button>
        </div>
        {activeTab === 'all' && (
          tasks.length === 0 ? (
            <EmptyState
              icon={ClipboardCheck}
              title="No tasks yet"
              description="Add a new task to get started."
            />
          ) : (
            <ol className="space-y-3 mb-8">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                  onEditTask={handleEditTask}
                  currentTab={activeTab}
                />
              ))}
            </ol>))}
        {activeTab === 'all' && (
          <TaskForm
            inputValue={inputValue}
            setInputValue={setInputValue}
            handleAddTask={handleAddTask}
          />)
        }
        {activeTab === 'completed' && (completedTasks.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="No completed tasks yet"
            description="Complete a task to see it here."
          />
        ) : (
          <ol className="space-y-3 mb-8">
            {completedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
                currentTab={activeTab}
              />
            ))}
          </ol>
        )
        )}
        {activeTab === 'completed' && (<div className="flex justify-center mt-6">
          <button onClick={() => setActiveTab('all')}
            className="
      bg-blue-500
      text-white
      px-4
      py-2
      rounded-lg
      hover:bg-blue-600
      transition
    "
          >
            Go to all tasks
          </button>
        </div>)}


      </div>
    </div >
  );
}

export default App;