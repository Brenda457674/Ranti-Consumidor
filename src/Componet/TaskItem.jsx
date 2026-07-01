import React from 'react'

const TaskItem = ({task, deleteTask}) => {
  return (
    <div className='task-item'>
        <span>{task.text}</span>
        <button onClick={ () => deleteTask(task.id)}>Eliminar</button>
    </div>
  )
}

export default TaskItem