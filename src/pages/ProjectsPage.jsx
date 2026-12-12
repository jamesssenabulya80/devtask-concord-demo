import { ArrowRight, FolderKanban, Plus } from 'lucide-react';
import { ErrorState, LoadingSkeleton } from '../components/StateFeedback';

function ProjectsPage({
  projectSummaries,
  isLoading,
  error,
  onRetry,
  onOpenProjectTasks,
  onCreateProjectTask,
}) {
  if (isLoading) {
    return <LoadingSkeleton variant="board" />;
  }

  return (
    <div className="page-stack">
      {error && <ErrorState message={error} onRetry={onRetry} compact />}

      <section className="projects-grid" aria-label="Projects overview">
        {projectSummaries.map((project) => (
          <article key={project.name} className="project-card">
            <div className="project-card-header">
              <div className="project-icon" aria-hidden="true">
                <FolderKanban size={19} />
              </div>

              <div className="project-title-block">
                <h2>{project.name}</h2>
                <p>
                  {project.total} task{project.total === 1 ? '' : 's'}
                  {project.highPriority > 0
                    ? ` · ${project.highPriority} high priority`
                    : ''}
                </p>
              </div>
            </div>

            <div className="project-progress">
              <div className="project-progress-label">
                <span>Completion</span>
                <strong>{project.completionRate}%</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${project.completionRate}%` }}
                />
              </div>
            </div>

            <div className="project-metrics">
              <div className="project-metric">
                <span className="metric-num">{project.todo}</span>
                <span className="metric-lbl">To Do</span>
              </div>
              <div className="project-metric">
                <span className="metric-num">{project.inProgress}</span>
                <span className="metric-lbl">In Progress</span>
              </div>
              <div className="project-metric">
                <span className="metric-num">{project.completed}</span>
                <span className="metric-lbl">Completed</span>
              </div>
            </div>

            <div className="project-card-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => onCreateProjectTask(project.name)}
              >
                <Plus size={15} />
                <span>Add Task</span>
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={() => onOpenProjectTasks(project.name)}
              >
                <span>View Tasks</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default ProjectsPage;
