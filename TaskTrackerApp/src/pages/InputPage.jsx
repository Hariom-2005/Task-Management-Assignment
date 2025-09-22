import React, { useContext, useRef, useEffect } from 'react'
import TaskContext from '../features/TaskContext';
import '../assets/inputPage.css'

function InputPage() {


    useEffect(() => {
        inputref.current.focus();       // Focus on input field when component renders
    }, []);

    const {task, setTask, btn, setBtn, 
            editId, setEditId, addTask, updateTask} = useContext(TaskContext); // to use the global values
    
    const inputref = useRef(null);
    

    const handleAddTask = () => {
        if(editId) {
            
            if(!task.trim()) return alert("Please Enter a Task");       // Prevent adding empty tasks
            updateTask(editId, task);       // Method to update task in context is called here
            setEditId(null);
            setTask("");
            setBtn("Add");
            return;
        }
        else{
            if(!task.trim()) return alert("Please Enter a Task"); // Prevent adding empty tasks
            addTask(task);// Method to add task in context is called here
            setTask("");
        }
    }

    return (
        <div className='main-container'>
            <h1 id='heading'>Task Manager</h1>

            <div className='input-container'> 
                <input type="text" 
                    value={task} onChange={(e) => setTask(e.target.value)} 
                    id='input'
                    ref={inputref} // reference to input field
                    placeholder='Add new task'
                />
                <button type='button' onClick={handleAddTask} id='button' >{btn}</button>
            </div>
        </div>
    )
}

export default InputPage
