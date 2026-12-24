import { useState } from "react"

export default function NewTask(){
    
    const [enteredTask , setEnteredTask] = useState(false);

    function handleChange(event){
        setEnteredTask(event.target.value);
    }
    function handleClick(){
        setEnteredTask("")
    }
    
    return <div>
        <input type="text" onChange={handleChange} value = {enteredTask}/>
        <button onClick = {handleClick}>Add Task</button>
    </div>
}