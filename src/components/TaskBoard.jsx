import { Plus } from 'lucide-react';
import { TASK_STATUSES } from '../services/mockData';
import TaskCard from './TaskCard';

function TaskBoard({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onCreateWithStatus,
  isMutating,
}) {
  return (
    <div className="task-board">
      {TASK_STATUSES.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.value);

        return (
          <section
            key={column.value}
            className="board-column"
            aria-label={`${column.label} column`}
          >
            <div className="board-column-header">
              <div className="column-title-group">
                <span
                  className={`column-dot status-${column.value}`}
                  aria-hidden="true"
                />
                <h2>{column.label}</h2>
                <span className="column-count">{columnTasks.length}</span>
              </div>

              {onCreateWithStatus && (
                <button
                  type="button"
                  className="column-add-btn"
                  onClick={() => onCreateWithStatus(column.value)}
                  aria-label={`Add task to ${column.label}`}
                  title={`Add task to ${column.label}`}
                >
                  <Plus size={15} />
                </button>
              )}
            </div>

            <div className="board-column-body">
              {columnTasks.length === 0 ? (
                <div className="column-empty">
                  <p>No {column.label.toLowerCase()} tasks</p>
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                    isMutating={isMutating}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default TaskBoard;
