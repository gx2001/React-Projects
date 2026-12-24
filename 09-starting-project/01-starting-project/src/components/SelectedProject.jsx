import Tasks from "./Tasks.jsx"
export default function SelectedProjected({project , onDelete }){
    return <div>
        <header>
            <div>
                <h1>You Have Selected this Project : {project.title}</h1>
                <button onClick={onDelete}>Delete</button>      
            </div>
            <div>
                <h1>{project.date}</h1>
                <button>{project.description}</button>      
            </div>
        </header>
        <Tasks onAddTask = {onAddTask} onDeleteTask= {onDeleteTask}></Tasks>
    </div>
}