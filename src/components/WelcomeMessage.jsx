function WelcomeMessage({ userName, activeTasksCount }) {

const getTaskText = (count) => {
  const isSingle = count === 1;
  return isSingle ? 'task' : 'tasks';
};

  return (
    <div>
      <h2 className="text-2xl font-medium text-gray-800 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }} >Welcome back, {userName}!</h2>
      <p className="text-gray-600 text-lg mb-4">You have <span className="text-indigo-600 font-semibold">{activeTasksCount}</span>{' '}
        {getTaskText(activeTasksCount)} pending.</p>
    </div>
  )
}

export default WelcomeMessage