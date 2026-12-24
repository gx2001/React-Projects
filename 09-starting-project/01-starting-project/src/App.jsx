import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import ProjectSidebar from "./components/ProjectsSidebar.jsx";
import { useState } from "react";
import SelectedProjected from "./components/SelectedProject.jsx";


function App() {

  const [projectsState , setProjectsState] = useState({
    selectedProjectId:undefined,
    projects:[],
    tasks : []
  });


  function handleAddTask(){

  }

  function handleDeleteTask(){

  }
  function handleDeleteProject(){
      setProjectsState(prevState =>{
        return {
        ...prevState,
        selectedProjectId:undefined, 
        projects: prevState.projects.filter((project)=> project.id !== prevState.selectedProjectId)
        };
      });
  }
  function handleSelectId(id){
      setProjectsState(prevState =>{
        return {
        ...prevState,
        selectedProjectId:id, 
        };
      });
  }

  function handleStartAddProject(){
    setProjectsState(prevState =>{
      return {
      ...prevState,
      selectedProjectId:null, 
      };
    });
  }

  function handleAddProject(projectData){
    setProjectsState(prevState=>{

      const newProject = {
        ...projectData,
        id:Math.random()
      };
      return{
          ...prevState,
          selectedProjectId:undefined,
          projects:[...prevState.projects , newProject]
      }
      
    });
  }

  //console.log(projectsState);
  const selectedProject = projectsState.projects.find(project => project.id === projectsState.selectedProjectId);

  let content = <SelectedProjected 
  project={selectedProject} 
  onDelete = {handleDeleteProject}
  onAddTask = {handleAddTask}
  onDeleteTask = {handleDeleteTask}></SelectedProjected>  ;
  
  if (projectsState.selectedProjectId === null ){
    content = <NewProject onAdd={handleAddProject}></NewProject>
  }else if (projectsState.selectedProjectId === undefined){
      content =<NoProjectSelected onStartAddProject = {handleStartAddProject}></NoProjectSelected>
  }
  return (
    <>
      <main>

      <ProjectSidebar 
      onStartAddProject = {handleStartAddProject}
      projects = {projectsState.projects}
      onSelectProject = {handleSelectId}

      >
      </ProjectSidebar>
      {content}
      
    </main>
   </>
  );
}

export default App;
