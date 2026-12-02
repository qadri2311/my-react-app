import { useState } from "react"

function ToDoList() {

    const [tasks, setTasks] = useState(["Take a Shower", "Eat breakfast", "gaming"])
    const [newTask, setNewTask] = useState("")

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() === "") return;
        setTasks(t => [...t, newTask]);
        setNewTask("");
    }

    function deleteTask(index) {
        setTasks(t => t.filter((_, i) => i !== index));
    }

    function moveTaskUp(index) {

        if (index === 0) return
        const updatedTasks = [...tasks];
        [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
        setTasks(updatedTasks);

    }

    function moveTaskDown(index) {

        if (index === tasks.length - 1) return;
        const updatedTasks = [...tasks];
        [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]]
        setTasks(updatedTasks)
    }

    return (
        <div className="to-do-list">

            <h1>To-Do-List</h1>

            <div>
                <input
                    type="text"
                    placeholder="Enter a task..."
                    value={newTask}
                    onChange={handleInputChange}
                />

                <button
                    className="add-button-to-do-list"
                    onClick={addTask}>
                    Add
                </button>

                <ol>
                    {tasks.map((task, index) =>

                        <li key={index}>
                            <span className="to-do-list-text">{task}</span>

                            <button
                                className="delete-button-to-do-list"
                                onClick={() => deleteTask(index)}>
                                Delete
                            </button>

                            <button
                                className="move-button-to-do-list"
                                onClick={() => moveTaskUp(index)}>
                                👆
                            </button>

                            <button
                                className="move-button-to-do-list"
                                onClick={() => moveTaskDown(index)}>
                                👇
                            </button>
                        </li>

                    )}
                </ol>
            </div>

        </div>
    )
}

export default ToDoList