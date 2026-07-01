import { useState } from 'react'
import './App.css'
import Header from './Componet/Header'
import TaskForm from './Componet/TaskForm'
import TaskList from './Componet/TaskList'


function App() {

  const [tasks, setTasks] = useState([]);

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now
      text: taskText
    };
    setTasks([...tasks, newTask]);
    };

    const deleteTask = (taskId) =>{
      setTasks(tasks.filter(task))
    }

  
 
  return (
    <div className="Container">
    <Header />
    <TaskForm addTask={addTask} />
    <TaskList tasks={tasks} deleteTask={deleteTask} />
    </div>
  )
}

export default App
