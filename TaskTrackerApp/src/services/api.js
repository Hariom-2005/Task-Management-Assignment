const URL = "http://localhost:3000";

//  Add a new task to the server
export const addApi = async (task) => {
  const res = await fetch(`${URL}/addTask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task }),
  });
  if (!res.ok) throw new Error("Failed to add task");
  return res.json();
};

//  Get all tasks from the server
export const getTasksApi = async () => {
  const res = await fetch(`${URL}/tasks`);
  if (!res.ok) throw new Error("Failed to get tasks");
  return res.json();           //converts to js object
};

// Update a task to the server
export const updateApi = async (id, task) => {
  const res = await fetch(`${URL}/updateTask/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task })        //Converts to json string to send to server
  });
  if (!res.ok) throw new Error("Failed to update task");
  return res.json();
};

//  Delete a task from the server
export const deleteApi = async (id) => {
  const res = await fetch(`${URL}/deleteTask/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete task");
  return res.json();
};

//  Toggle complete status of a task
export const toggleApi = async (id) => {
  const res = await fetch(`${URL}/toggletask/${id}`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Failed to toggle task");
  return res.json();
};
