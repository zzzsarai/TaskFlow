import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styles from './styles.css';

function TaskManagementApp() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (task) {
      setTasks([...tasks, task]);
      setTask(''); 
    }
  };

  const handleRemoveTask = (taskToRemove) => {
    setTasks(tasks.filter((t) => t !== taskToRemove)); 
  };

  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/tasks">Add Tasks</Link></li>
        </ul>

        <Routes>
          <Route path="/" element={<h2>Home</h2>} />
          <Route
            path="/tasks"
            element={
              <div>
                <h2>Tasks</h2>
                <form onSubmit={handleAddTask}>
                  <input
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Enter a task"
                  />
                  <button type="submit">Add Task</button>
                </form>

                <ul>
                  {tasks.map((task, index) => (
                    <li key={index}>
                      {task}
                      <button onClick={() => handleRemoveTask(task)} style={{ marginLeft: '10px', cursor: 'pointer' }}>Remove</button>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </Routes>
      </nav>
    </Router>
  );
}

export default TaskManagementApp;
