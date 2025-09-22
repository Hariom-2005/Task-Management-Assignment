import { useMemo } from "react";

function useFilteredTasks(tasks, filter) {
    return useMemo(() => {
        switch (filter) {
            case "completed":
                return tasks.filter(task => task.completed);
            case "pending":
                return tasks.filter(task => !task.completed);
            default:
                return tasks;
        }
    }, [tasks, filter]);
}

export default useFilteredTasks;
