import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { TASK_PRIORITIES, TASK_STATUSES } from '../services/mockData';

function TaskModalForm({
  initialTask,
  defaultStatus,
  defaultProject,
  availableProjects,
  isSubmitting,
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(initialTask);

  const [title, setTitle] = useState(() => initialTask?.title || '');
  const [description, setDescription] = useState(
    () => initialTask?.description || '',
  );
  const [status, setStatus] = useState(
    () => initialTask?.status || defaultStatus || 'todo',
  );
  const [priority, setPriority] = useState(
    () => initialTask?.priority || 'medium',
  );
  const [project, setProject] = useState(
    () =>
      initialTask?.project ||
      defaultProject ||
      availableProjects[0] ||
      'Core Platform',
  );
  const [dueDate, setDueDate] = useState(() => initialTask?.dueDate || '');
  const [tagsInput, setTagsInput] = useState(() =>
    Array.isArray(initialTask?.tags) ? initialTask.tags.join(', ') : '',
  );
  const [assignee, setAssignee] = useState(
    () => initialTask?.assignee || 'James',
  );
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitting, onClose]);

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setValidationError('Please enter a task title.');
      return;
    }

    if (trimmedTitle.length > 120) {
      setValidationError('Task title must be 120 characters or fewer.');
      return;
    }

    setValidationError('');

    try {
      await onSubmit({
        title: trimmedTitle,
        description: description.trim(),
        status,
        priority,
        project: project.trim() || 'Core Platform',
        dueDate: dueDate || null,
        tags: tagsInput
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        assignee: assignee.trim() || 'James',
      });
      onClose();
    } catch (err) {
      setValidationError(err.message || 'Unable to save task.');
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => !isSubmitting && onClose()}
      role="presentation"
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="task-modal-title">
              {isEditing ? 'Edit Task' : 'Create New Task'}
            </h2>
            <p className="modal-subtitle">
              {isEditing
                ? 'Update task details, status, or priority.'
                : 'Add a task to your DevTask workspace.'}
            </p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleFormSubmit} noValidate>
          {validationError && (
            <div className="form-error-banner" role="alert">
              {validationError}
            </div>
          )}

          <div className="form-field">
            <label htmlFor="task-title">
              Title <span className="required-mark">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g., Implement task search and filter bar"
              maxLength={120}
              autoFocus
            />
          </div>

          <div className="form-field">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Add acceptance criteria, context, or implementation notes..."
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-status">Status</label>
              <select
                id="task-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {TASK_STATUSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                {TASK_PRIORITIES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-project">Project</label>
              <input
                id="task-project"
                list="devtask-project-options"
                value={project}
                onChange={(event) => setProject(event.target.value)}
                placeholder="Select or enter a project"
              />
              <datalist id="devtask-project-options">
                {availableProjects.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </div>

            <div className="form-field">
              <label htmlFor="task-due-date">Due Date</label>
              <input
                id="task-due-date"
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-tags">Tags (comma-separated)</label>
              <input
                id="task-tags"
                type="text"
                value={tagsInput}
                onChange={(event) => setTagsInput(event.target.value)}
                placeholder="frontend, ui, api"
              />
            </div>

            <div className="form-field">
              <label htmlFor="task-assignee">Assignee</label>
              <input
                id="task-assignee"
                type="text"
                value={assignee}
                onChange={(event) => setAssignee(event.target.value)}
                placeholder="James"
              />
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TaskModal({
  isOpen,
  initialTask,
  defaultStatus = 'todo',
  defaultProject = 'Core Platform',
  availableProjects = [],
  isSubmitting = false,
  onClose,
  onSubmit,
}) {
  if (!isOpen) {
    return null;
  }

  const formKey = `${initialTask?.id || 'new'}-${defaultStatus}-${defaultProject}`;

  return (
    <TaskModalForm
      key={formKey}
      initialTask={initialTask}
      defaultStatus={defaultStatus}
      defaultProject={defaultProject}
      availableProjects={availableProjects}
      isSubmitting={isSubmitting}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

export default TaskModal;
