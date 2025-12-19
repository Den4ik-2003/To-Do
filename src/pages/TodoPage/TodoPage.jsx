import React, { useState } from 'react';
import './TodoPage.css';


const TodoItem = ({ task, onComplete, onDelete }) => {
  return (
    <div className="todo-item">
      <span className={task.completed ? 'completed' : ''}>{task.text}</span>
      <button onClick={() => onComplete(task.id)}>{task.completed ? 'Відмінити' : 'Виконано'}</button>
      <button onClick={() => onDelete(task.id)}>Видалити</button>
    </div>
  );
};

const TodoPage = () => {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (taskText) {
      const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
      };
      setTasks([...tasks, newTask]);
      setTaskText('');
    }
  };

  const completeTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="TodoPage">
      <h1>Todo Page</h1>
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Додати нове завдання"
      />
      <button onClick={addTask}>Додати</button>
      
      <div className="task-list">
        {tasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            onComplete={completeTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoPage;
