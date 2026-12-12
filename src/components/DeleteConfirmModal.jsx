import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

function DeleteConfirmModal({
  task,
  isDeleting = false,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!task) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, isDeleting, onCancel]);

  if (!task) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      onClick={() => !isDeleting && onCancel()}
      role="presentation"
    >
      <div
        className="modal-panel modal-panel-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div className="delete-header-title">
            <span className="delete-badge-icon" aria-hidden="true">
              <AlertTriangle size={18} />
            </span>
            <h2 id="delete-modal-title">Delete Task</h2>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onCancel}
            disabled={isDeleting}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="delete-modal-body">
          <p>
            Are you sure you want to delete{' '}
            <strong>&ldquo;{task.title}&rdquo;</strong>? This action cannot be
            undone.
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>

          <button
            type="button"
            className="danger-button"
            onClick={() => onConfirm(task.id)}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete Task'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;
