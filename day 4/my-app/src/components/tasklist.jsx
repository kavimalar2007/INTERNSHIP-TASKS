import TaskCard from "./taskcard.jsx";

function TaskList() {
    const tasks = [
        {
            id: 1,
            name: "Title1",
            msg: "title 1 is shown",
            age: 20,
        },
        {
            id: 2,
            name: "Title2",
            msg: "title2 is shown",
            age: 30,
        },
        {
            id: 3,
            name: "Title3",
            msg: "title3 is shown",
            age: 40,
        }

    ]
    return (
        <>
            <h1>task list:</h1>
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    name={task.name}
                    message={task.msg}
                    age={task.age}
                />
            ))}
        </>
    )
}

export default TaskList;
