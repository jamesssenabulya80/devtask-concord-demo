import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Flame,
  Layers,
  ListTodo,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from '../components/StateFeedback';
import TaskBoard from '../components/TaskBoard';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';

function Dashboard({
  tasks,
  filteredTasks,
  stats,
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
  const priorityCounts = {
    high: tasks.filter((task) => task.priority === 'high').length,
    medium: tasks.filter((task) => task.priority === 'medium').length,
    low: tasks.filter((task) => task.priority === 'low').length,
  };

  return (
    <div className="page-stack">
      {/* KPI Statistics */}
      <section className="stats-grid" aria-label="Task statistics">
        <StatCard
          label="Total Tasks"
          value={stats.total}
          helper={`${stats.completionRate}% overall completion`}
          icon={Layers}
          tone="primary"
        />
        <StatCard
          label="To Do"
          value={stats.todo}
          helper="Queued in backlog"
          icon={ListTodo}
          tone="neutral"
        />
        <StatCard
          label="In Progress"
          value={stats.inProgress}
          helper="Currently active"
          icon={Clock3}
          tone="warning"
        />
        <StatCard
          label="Completed"
          value={stats.completed}
          helper="Shipped & verified"
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          label="High Priority Open"
          value={stats.highPriority}
          helper={
            stats.overdue > 0
              ? `${stats.overdue} overdue task${stats.overdue > 1 ? 's' : ''}`
              : 'No overdue tasks'
          }
          icon={stats.overdue > 0 ? AlertCircle : Flame}
          tone={stats.overdue > 0 ? 'danger' : 'info'}
        />
      </section>

      {/* Progress & Priority Breakdown */}
      <section className="overview-panels" aria-label="Workspace summary">
        <article className="panel-card">
          <div className="panel-card-header">
            <div>
              <h2>Sprint Progress</h2>
              <p className="panel-subtitle">
                {stats.completed} of {stats.total} tasks completed
              </p>
            </div>
            <span className="progress-percent">{stats.completionRate}%</span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={stats.completionRate}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Overall task completion"
          >
            <div
              className="progress-fill"
              style={{ width: `${stats.completionRate}%` }}
            />
          </div>

          <div className="progress-legend">
            <span>
              <i className="legend-dot status-todo" /> To Do ({stats.todo})
            </span>
            <span>
              <i className="legend-dot status-in_progress" /> In Progress (
              {stats.inProgress})
            </span>
            <span>
              <i className="legend-dot status-completed" /> Completed (
              {stats.completed})
            </span>
          </div>
        </article>

        <article className="panel-card">
          <div className="panel-card-header">
            <div>
              <h2>Priority Mix</h2>
              <p className="panel-subtitle">
                Distribution across all workspace tasks
              </p>
            </div>
          </div>

          <div className="priority-bars">
            {[
              { key: 'high', label: 'High', count: priorityCounts.high },
              { key: 'medium', label: 'Medium', count: priorityCounts.medium },
              { key: 'low', label: 'Low', count: priorityCounts.low },
            ].map((item) => {
              const pct =
                stats.total > 0
                  ? Math.round((item.count / stats.total) * 100)
                  : 0;
              return (
                <div key={item.key} className="priority-bar-row">
                  <div className="priority-bar-meta">
                    <span className={`priority-badge priority-${item.key}`}>
                      {item.label}
                    </span>
                    <span className="priority-bar-count">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="mini-track">
                    <div
                      className={`mini-fill priority-${item.key}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {/* Filters + Active Task Workspace */}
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

export default Dashboard;
