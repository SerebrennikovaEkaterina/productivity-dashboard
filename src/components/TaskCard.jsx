import { Trash2, Pencil } from 'lucide-react';
import { useState } from 'react'

function TaskCard({ task, onToggleTask, onDeleteTask, onEditTask, currentTab }) {

  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)

  const handleSaveEdit = () => {

    if (!editedTitle.trim()) return

    onEditTask(task.id, editedTitle)

    setIsEditing(false)
  }

  return (
    <li className="
        flex
        hover:shadow-md
        transition
        items-center
        gap-3
        bg-gray-50
        rounded-lg
        p-4
        shadow-sm"
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleTask(task.id)}
        className="
        w-5
        h-5
        accent-blue-500
        cursor-pointer"
      />
      {isEditing ? (
        <input
          autoFocus
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          className="
    flex-1
    border
    border-gray-300
    rounded-lg
    px-3
    py-2
    focus:outline-none
    focus:ring-2
    focus:ring-blue-400
  "
        />
      ) : (
        <span
          className={
            task.completed && currentTab === 'all'
              ? 'line-through text-gray-400'
              : 'text-gray-800'
          }
        >
          {task.title}
        </span>
      )
      }

      {isEditing ? (
        <div className='ml-auto flex items-center gap-2'>
          <button onClick={handleSaveEdit} className='ml-2 px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition'>
            Save
          </button>
          <button
            onClick={() => {
              setEditedTitle(task.title)
              setIsEditing(false)
            }}
          >
            Cancel
          </button>
        </div>
      ) : (<div className='ml-auto flex items-center gap-2'>
        <button onClick={() => setIsEditing(true)} className='w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-800 hover:text-red-500 active:scale-95 focus:ring-2 transition'>
          <Pencil
            size={18} />
        </button>
        <button
          onClick={() => onDeleteTask(task.id)}
          className='w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-800 hover:text-red-500 active:scale-95 focus:ring-2 transition'
        >
          <Trash2 size={18} />
        </button>
      </div>)}


    </li>
  )
}

export default TaskCard