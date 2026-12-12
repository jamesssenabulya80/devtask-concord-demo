import { Calendar, Folder, Pencil, Trash2 } from 'lucide-react';
import { isTaskOverdue } from '../hooks/useTasks';
import { TASK_STATUSES } from '../services/mockData';
import { formatDueDate, getPriorityLabel } from '../utils/taskFormatters';

function TaskList({ tasks, onEdit, onDelete, onStatusChange, isMutating }) {
  return (
    <div className="task-list-wrapper">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Project</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Due Date</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const overdue = isTaskOverdue(task);

            return (
              <tr key={task.id} className={`task-row status-${task.status}`}>
                <td>
                  <div className="table-task-main">
                    <span className="table-task-title">{task.title}</span>
                    {task.description && (
                      <span className="table-task-desc">{task.description}</span>
                    )}
                    {task.tags && task.tags.length > 0 && (
                      <div className="task-tags compact">
                        {task.tags.map((tag) => (
                          <span key={tag} className="tag-chip">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </td>

                <td>
                  <span className="project-pill">
                    <Folder size={12} aria-hidden="true" />
                    <span>{task.project}</span>
                  </span>
                </td>

                <td>
                  <span className={`priority-badge priority-${task.priority}`}>
                    {getPriorityLabel(task.priority)}
                  </span>
                </td>

                <td>
                  <select
                    className={`status-select status-${task.status}`}
                    value={task.status}
                    disabled={isMutating}
                    onChange={(event) =>
                      onStatusChange(task.id, event.target.value)
                    }
                    aria-label={`Change status for ${task.title}`}
                  >
                    {TASK_STATUSES.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <span className={`due-date ${overdue ? 'overdue' : ''}`}>
                    <Calendar size={13} aria-hidden="true" />
                    <span>
                      {formatDueDate(task.dueDate)}
                      {overdue ? ' (Overdue)' : ''}
                    </span>
                  </span>
                </td>

                <td className="actions-col">
                  <div className="table-actions">
                    <button
                      type="button"
                      className="card-icon-btn"
                      onClick={() => onEdit(task)}
                      aria-label={`Edit task ${task.title}`}
                      title="Edit task"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      className="card-icon-btn danger"
                      onClick={() => onDelete(task)}
                      aria-label={`Delete task ${task.title}`}
                      title="Delete task"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
