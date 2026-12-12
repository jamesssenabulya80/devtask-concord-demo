import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  Kanban,
  List,
  RotateCcw,
} from 'lucide-react';
import { TASK_PRIORITIES, TASK_STATUSES } from '../services/mockData';

function TaskFilters({
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  projectFilter,
  onProjectChange,
  availableProjects,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderToggle,
  viewMode,
  onViewModeChange,
  hasActiveFilters,
  onClearFilters,
  totalCount,
  filteredCount,
}) {
  return (
    <section className="filters-toolbar" aria-label="Task filters and sorting">
      <div className="status-pills" role="tablist" aria-label="Filter by status">
        <button
          type="button"
          role="tab"
          aria-selected={statusFilter === 'all'}
          className={`filter-pill ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() => onStatusChange('all')}
        >
          All
        </button>

        {TASK_STATUSES.map((status) => (
          <button
            key={status.value}
            type="button"
            role="tab"
            aria-selected={statusFilter === status.value}
            className={`filter-pill ${
              statusFilter === status.value ? 'active' : ''
            }`}
            onClick={() => onStatusChange(status.value)}
          >
            {status.label}
          </button>
        ))}
      </div>

      <div className="filters-controls">
        <select
          className="filter-select"
          value={priorityFilter}
          onChange={(event) => onPriorityChange(event.target.value)}
          aria-label="Filter by priority"
        >
          <option value="all">All Priorities</option>
          {TASK_PRIORITIES.map((priority) => (
            <option key={priority.value} value={priority.value}>
              {priority.label} Priority
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={projectFilter}
          onChange={(event) => onProjectChange(event.target.value)}
          aria-label="Filter by project"
        >
          <option value="all">All Projects</option>
          {availableProjects.map((project) => (
            <option key={project} value={project}>
              {project}
            </option>
          ))}
        </select>

        <div className="sort-group">
          <select
            className="filter-select"
            value={sortBy}
            onChange={(event) => onSortByChange(event.target.value)}
            aria-label="Sort tasks by"
          >
            <option value="updatedAt">Sort: Recently Updated</option>
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
            <option value="status">Sort: Status</option>
            <option value="title">Sort: Title</option>
          </select>

          <button
            type="button"
            className="icon-button"
            onClick={onSortOrderToggle}
            aria-label={`Sort direction: ${
              sortOrder === 'asc' ? 'Ascending' : 'Descending'
            }`}
            title={sortOrder === 'asc' ? 'Ascending' : 'Descending'}
          >
            {sortOrder === 'asc' ? (
              <ArrowUpNarrowWide size={17} />
            ) : (
              <ArrowDownWideNarrow size={17} />
            )}
          </button>
        </div>

        {onViewModeChange && (
          <div className="view-toggle" role="group" aria-label="Task view mode">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'board' ? 'active' : ''}`}
              onClick={() => onViewModeChange('board')}
              aria-label="Board view"
              title="Board view"
            >
              <Kanban size={16} />
              <span>Board</span>
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
              title="List view"
            >
              <List size={16} />
              <span>List</span>
            </button>
          </div>
        )}

        {hasActiveFilters && (
          <button
            type="button"
            className="ghost-button"
            onClick={onClearFilters}
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="filters-meta">
        <span>
          Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{' '}
          tasks
        </span>
      </div>
    </section>
  );
}

export default TaskFilters;
