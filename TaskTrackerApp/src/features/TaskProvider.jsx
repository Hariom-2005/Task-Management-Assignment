import TaskContext from "./TaskContext";
import { useState, useEffect } from "react";
import { getTasksApi, addApi, updateApi, deleteApi, toggleApi } from "../services/api";

const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [btn, setBtn] = useState("Add");

  //  Fetch all tasks on load of the app
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasksApi();       // Fetch tasks from server
        setTasks(data);
      } catch (err) {
        console.error("Error fetching tasks:", err);      //if any error occurs
      }
    };
    fetchTasks();
  }, []);

  //  Add new task method
  const addTask = async (task) => {
    try {
      const newTask = await addApi(task);           // Call the addApi function to add task on server
      setTasks((prev) => [...prev, newTask]);       //Update the local state
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  //  Update task method
  const updateTask = async (id, updatedTask) => {
    try {
      setEditId(id); //update the editId state
      setTask(updatedTask);
      setBtn("Update");
      const task = await updateApi(id, updatedTask);                       // Call the updateApi function to update task on server
      setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));       //Update the local state
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  //  Delete task method
  const deleteTask = async (id) => {
    try {
      await deleteApi(id);                    // Call the deleteApi function to delete task on server
      setTasks((prev) => prev.filter((t) => t.id !== id));             //Update the local state
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  //  Toggle complete method
  const toggleComplete = async (id) => {
    try {
      const toggle = await toggleApi(id);              // Call the toggleApi function to toggle task on server
      setTasks((prev) => prev.map((t) => (t.id === id ? toggle : t)));           //Update the local state
    } catch (err) {
      console.error("Error toggling task:", err);
    }
  };

  return (
    <TaskContext.Provider
      value={{ tasks, task, editId, btn, setBtn, setEditId, setTask, addTask, updateTask, deleteTask, toggleComplete }}>
      {children}
    </TaskContext.Provider>
  );
};

export default TaskProvider;
