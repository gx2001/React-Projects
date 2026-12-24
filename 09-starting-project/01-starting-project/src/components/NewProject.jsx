import Input from "./Input.jsx";
import Modal from "./Modal.jsx"
import {useRef} from 'react';


export default function NewProject({onAdd}){
    const modal = useRef();
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function handleSave(){
        const enteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredDate = dueDate.current.value;


        if (enteredTitle.trim() === '' || enteredDescription.trim() === '' || enteredDate.trim() === ''){

            modal.current.open();
            return;
        }

        onAdd({
            title : enteredTitle,
            description:enteredDescription,
            dueDate:enteredDate
        })

        
    }
    
    return(
    <>
    <Modal ref = {modal} buttonCaption = "Close">
        <h2>Invalvid Input</h2>
    </Modal>
    <div>
            <menu>
                <li><button>Cancel Project</button></li>
                <li><button onClick = {handleSave}>Save Button</button></li>
            </menu>
            <div>
                <Input  type = "text" ref={title} label = "Title" />
                <Input ref={description} textarea={true} label = "Description"/>
                <Input type ="date" ref = {dueDate} label ="Due Date"/>
            </div>
        </div>
    </>
    );
        
    
    
}