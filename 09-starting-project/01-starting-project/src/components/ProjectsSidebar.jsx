import Button from "./Button.jsx";


export default function ProjectSidebar({
  onStartAddProject,
  projects,
  onSelectProject,
  selectedProjectId
}) {
  return (
    <aside>
      <div>
        <h2>Your Projects</h2>
        <Button onClick={onStartAddProject}>+Add Project</Button>
      </div>
      <ul>
        {projects.map((project) => {
          return (
            <li key={project.id}>
              <button onClick={() => onSelectProject(project.id)}>
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
