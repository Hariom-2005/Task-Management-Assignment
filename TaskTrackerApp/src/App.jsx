import React from 'react'
import InputPage from './pages/InputPage'
import TasksPage from './pages/TasksPage'
import TaskProvider from './features/TaskProvider';

function App() {
  return (
    <TaskProvider>
      <InputPage />
      <TasksPage />
    </TaskProvider>
  )
}

export default App
