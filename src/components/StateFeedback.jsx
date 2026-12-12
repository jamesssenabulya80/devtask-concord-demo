import { AlertTriangle, Inbox, Plus, RotateCcw, SearchX } from 'lucide-react';

export function LoadingSkeleton({ variant = 'board' }) {
  if (variant === 'list') {
    return (
      <div className="skeleton-list" aria-busy="true" aria-label="Loading tasks">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="skeleton-row">
            <div className="skeleton-line wide" />
            <div className="skeleton-line medium" />
            <div className="skeleton-line short" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="skeleton-grid" aria-busy="true" aria-label="Loading tasks">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-line short" />
          <div className="skeleton-line wide" />
          <div className="skeleton-line medium" />
          <div className="skeleton-footer">
            <div className="skeleton-pill" />
            <div className="skeleton-pill" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  compact = false,
}) {
  return (
    <div
      className={`feedback-card error-state ${compact ? 'compact' : ''}`}
      role="alert"
    >
      <div className="feedback-icon error">
        <AlertTriangle size={20} />
      </div>

      <div className="feedback-body">
        <h3>{title}</h3>
        <p>{message || 'Unable to load task data right now. Please try again.'}</p>
      </div>

      {onRetry && (
        <button type="button" className="secondary-button" onClick={onRetry}>
          <RotateCcw size={15} />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  hasFilters = false,
  onResetFilters,
  onCreateTask,
  title,
  description,
}) {
  const Icon = hasFilters ? SearchX : Inbox;

  return (
    <div className="feedback-card empty-state">
      <div className="feedback-icon">
        <Icon size={26} />
      </div>

      <h3>
        {title ||
          (hasFilters ? 'No tasks match your filters' : 'No tasks in your workspace')}
      </h3>
      <p>
        {description ||
          (hasFilters
            ? 'Try adjusting your search query, status, priority, or project filters.'
            : 'Create your first task to start organizing and tracking your work.')}
      </p>

      <div className="empty-actions">
        {hasFilters && onResetFilters && (
          <button
            type="button"
            className="secondary-button"
            onClick={onResetFilters}
          >
            <RotateCcw size={15} />
            <span>Clear filters</span>
          </button>
        )}

        {onCreateTask && (
          <button
            type="button"
            className="primary-button"
            onClick={onCreateTask}
          >
            <Plus size={16} />
            <span>Create Task</span>
          </button>
        )}
      </div>
    </div>
  );
}
