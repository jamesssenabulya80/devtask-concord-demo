import { Calendar, Folder, Pencil, Trash2 } from 'lucide-react';
import { isTaskOverdue } from '../hooks/useTasks';
import { TASK_STATUSES } from '../services/mockData';
import { formatDueDate, getPriorityLabel } from '../utils/taskFormatters';

function TaskCard({ task, onEdit, onDelete, onStatusChange, isMutating }) {
  const overdue = isTaskOverdue(task);

  return (
    <article className={`task-card status-${task.status}`}>
      <div className="task-card-top">
        <div className="task-badges">
          <span className={`priority-badge priority-${task.priority}`}>
            {getPriorityLabel(task.priority)}
          </span>

          <span className="project-pill">
            <Folder size={12} aria-hidden="true" />
            <span>{task.project}</span>
          </span>
        </div>

        <div className="task-card-actions">
          <button
            type="button"
            className="card-icon-btn"
            onClick={() => onEdit(task)}
            aria-label={`Edit task ${task.title}`}
            title="Edit task"
          >
            <Pencil size={14} />
          </button>

          <button
            type="button"
            className="card-icon-btn danger"
            onClick={() => onDelete(task)}
            aria-label={`Delete task ${task.title}`}
            title="Delete task"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <h3 className="task-card-title">{task.title}</h3>

      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="task-card-footer">
        <span className={`due-date ${overdue ? 'overdue' : ''}`}>
          <Calendar size={13} aria-hidden="true" />
          <span>
            {formatDueDate(task.dueDate)}
            {overdue ? ' (Overdue)' : ''}
          </span>
        </span>

        <select
          className={`status-select status-${task.status}`}
          value={task.status}
          disabled={isMutating}
          onChange={(event) => onStatusChange(task.id, event.target.value)}
          aria-label={`Change status for ${task.title}`}
        >
          {TASK_STATUSES.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}

export default TaskCard;
