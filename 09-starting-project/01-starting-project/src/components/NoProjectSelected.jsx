import noProjectImage from '../assets/no-projects.png';
import Button from './Button.jsx';

export default function NoProjectSelected({ onStartAddProject }) {
  return (
    <div className="flex flex-col items-center text-center mt-10">
      <img
        src={noProjectImage}
        alt="An Empty task list"
        className="w-48 h-auto mb-6"
      />
      <h2 className="text-2xl font-semibold mb-2">No Project Selected</h2>
      <p className="mb-4">Select a project or get started with a new one</p>
      <Button onClick={onStartAddProject}>+ Create a new Project</Button>
    </div>
  );
}
