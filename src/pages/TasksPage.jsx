import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from '../components/StateFeedback';
import TaskBoard from '../components/TaskBoard';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';

function TasksPage({
  tasks,
  filteredTasks,
  isLoading,
  isMutating,
  error,
  hasActiveFilters,
  searchQuery,
  statusFilter,
  priorityFilter,
  projectFilter,
  availableProjects,
  sortBy,
  sortOrder,
  viewMode,
  onStatusChange,
  onPriorityChange,
  onProjectChange,
  onSortByChange,
  onSortOrderToggle,
  onViewModeChange,
  onClearFilters,
  onRetry,
  onCreateTask,
  onEditTask,
  onDeleteTask,
  onTaskStatusChange,
}) {
  return (
    <div className="page-stack">
      <TaskFilters
        statusFilter={statusFilter}
        onStatusChange={onStatusChange}
        priorityFilter={priorityFilter}
        onPriorityChange={onPriorityChange}
        projectFilter={projectFilter}
        onProjectChange={onProjectChange}
        availableProjects={availableProjects}
        sortBy={sortBy}
        onSortByChange={onSortByChange}
        sortOrder={sortOrder}
        onSortOrderToggle={onSortOrderToggle}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={onClearFilters}
        totalCount={tasks.length}
        filteredCount={filteredTasks.length}
      />

      {error && (
        <ErrorState
          message={error}
          onRetry={onRetry}
          compact={tasks.length > 0}
        />
      )}

      {isLoading ? (
        <LoadingSkeleton variant={viewMode} />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          hasFilters={hasActiveFilters || Boolean(searchQuery.trim())}
          onResetFilters={onClearFilters}
          onCreateTask={() => onCreateTask()}
        />
      ) : viewMode === 'list' ? (
        <TaskList
          tasks={filteredTasks}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
          onStatusChange={onTaskStatusChange}
          isMutating={isMutating}
        />
      ) : (
        <TaskBoard
          tasks={filteredTasks}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
          onStatusChange={onTaskStatusChange}
          onCreateWithStatus={(status) => onCreateTask({ status })}
          isMutating={isMutating}
        />
      )}
    </div>
  );
}

export default TasksPage;
