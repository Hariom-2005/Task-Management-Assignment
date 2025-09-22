import express from 'express';
import { nanoid } from 'nanoid';
import fs from 'fs';
import cors from 'cors';

const app = express(); // Create an instance of express app
const PORT = 3000;

const tasksFilePath = './tasks.json';

// function to read tasks fresh each time from main file
const readTasks = () => JSON.parse(fs.readFileSync(tasksFilePath, 'utf-8'));

// function to write tasks back to main file
const writeTasks = (tasks) => fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2));

app.use(cors()); // Allow requests from frontend (different origin)
app.use(express.json());



//The endpoints

// Add a new task
app.post('/addTask', (req, res) => {
    const { task } = req.body;
    if (!task) {
        return res.status(400).send('Please provide a task');
    }

    const tasks = readTasks();
    const createdAt = new Date().toLocaleString();
    // Create a new task object
    const newTask = {
        id: nanoid(),
        task,
        completed: false,
        createdAt,
        editable: true
    };

    tasks.push(newTask);// Add the new task to the array
    writeTasks(tasks);  //Again write the file

    res.status(201).json(newTask);
});

// Get all tasks
app.get('/tasks', (req, res) => {
    const tasks = readTasks();
    res.json(tasks);
});

// Update a task
app.put('/updateTask/:id', (req, res) => {
    const { id } = req.params;
    const { task } = req.body;

    const tasks = readTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);//Get index of task to updated

    if (taskIndex === -1) {
        return res.status(404).send('Task not found');
    }

    tasks[taskIndex].task = task; // update text on the index
    writeTasks(tasks);

    res.status(200).json(tasks[taskIndex]);
});

// Delete a task
app.delete('/deleteTask/:id', (req, res) => {
    const { id } = req.params;

    const tasks = readTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);// Get index of task to be deleted

    if (taskIndex === -1) {
        return res.status(404).send('Task not found');
    }

    const [deletedTask] = tasks.splice(taskIndex, 1);// Remove the task from array
    writeTasks(tasks);

    res.status(200).json(deletedTask);
});

// Toggle task completion
app.patch('/toggleTask/:id', (req, res) => {
    const { id } = req.params;

    const tasks = readTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).send('Task not found');
    }

    tasks[taskIndex].completed = !tasks[taskIndex].completed; // toggle the completed
    tasks[taskIndex].editable = !tasks[taskIndex].editable; // disable edit if completed
    writeTasks(tasks);

    res.status(200).json(tasks[taskIndex]);
});

// starts the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
