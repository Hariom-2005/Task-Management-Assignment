import { useContext, useState } from 'react';
import TaskContext from '../features/TaskContext';
import FilterControls from '../components/filterControles'; //filter control component import
import useFilteredTasks from '../components/useFilteredTasks';   // custom hook import
import '../assets/TasksPage.css'


function TasksPage() {

    // get tasks and actions from context
    const { tasks, updateTask, deleteTask, toggleComplete } = useContext(TaskContext);

    // state for current filter
    const [filter, setFilter] = useState("all");

    // filter tasks using custom hook
    // using './components/useFilteredTasks' custom hook
    const filteredTasks = useFilteredTasks(tasks, filter); 

    return (
        <div id="tasksPageContainer">

            {/* Render filter controls */}
            {/*using './components/filterControles' component */}
            <FilterControls filter={filter} setFilter={setFilter} />

            {/* Task list */}
            <div id="taskList">
                
                {/* Map over filtered tasks and render each task */}
                {filteredTasks.map((taskObj) => (

                    <div key={taskObj.id} className="taskCard">

                        <div className='taskHeader'>
                            <p className='info'>Created at: {taskObj.createdAt}</p>
                            <p className='info'>Status: {taskObj.completed ? "Completed" : "Pending"}</p>
                        </div>

                        {/* Task text */}
                        <p id='taskText'>{taskObj.task}</p>

                        {/* Action buttons Div */}
                        <div className="taskActions"> 

                            <button onClick={() => toggleComplete(taskObj.id)} id='statusbtn' >
                                {taskObj.completed ? "Completed" : "Pending"}
                            </button>

                            <button onClick={() => updateTask(taskObj.id, taskObj.task)}
                             disabled={!taskObj.editable} id='editbtn'>
                                Update
                            </button>

                            <button onClick={() => deleteTask(taskObj.id)} id='deletebtn'>
                                Delete
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}

export default TasksPage;
