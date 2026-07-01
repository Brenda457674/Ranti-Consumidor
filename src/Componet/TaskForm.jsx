 import { useState } from "react";
function TaskForm({addTask}){
    const [task, setTask] = useState('');

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(task.trim() == "") return;
        addTask(task);
        setTask('');
    }

    return(
    <form onSubmit={handleSubmit}>
       <input
       type="text"
       value={task}
       onChange={(e) => setTask(e.target.value)}
       placeholder="Nueva Tarea"
    />
    <button type="submit">Agregar Tarea</button>
    </form>
);
}

export default TaskForm;