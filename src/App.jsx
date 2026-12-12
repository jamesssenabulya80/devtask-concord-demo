import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TaskModal from './components/TaskModal';
import { useTasks } from './hooks/useTasks';
import { useTheme } from './hooks/useTheme';
import Dashboard from './pages/Dashboard';
import ProjectsPage from './pages/ProjectsPage';
import SettingsPage from './pages/SettingsPage';
import TasksPage from './pages/TasksPage';

const PAGE_META = {
  '/': {
    title: 'Dashboard',
    subtitle: 'Track sprint velocity, task status, and upcoming priorities.',
  },
  '/tasks': {
    title: 'My Tasks',
    subtitle: 'Create, organize, filter, and update tasks across your workflow.',
  },
  '/projects': {
    title: 'Projects',
    subtitle: 'Monitor progress and task distribution across active streams.',
  },
  '/settings': {
    title: 'Settings',
    subtitle: 'Customize appearance, local mock storage, and API test states.',
  },
};

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, isDark, toggleTheme, setTheme } = useTheme();

  const {
    tasks,
    filteredTasks,
    stats,
    projectSummaries,
    availableProjects,
    isLoading,
    isMutating,
    error,
    simulateError,
    hasActiveFilters,
    searchQuery,
    statusFilter,
    priorityFilter,
    projectFilter,
    sortBy,
    sortOrder,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    setProjectFilter,
    setSortBy,
    setSortOrder,
    clearFilters,
    refreshTasks,
    createTask,
    updateTask,
    deleteTask,
    resetDemoData,
    toggleSimulateError,
  } = useTasks();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState('board');

  const [taskModalState, setTaskModalState] = useState({
    isOpen: false,
    task: null,
    defaultStatus: 'todo',
    defaultProject: 'Core Platform',
  });
  const [taskToDelete, setTaskToDelete] = useState(null);

  const pageInfo = useMemo(
    () => PAGE_META[location.pathname] || PAGE_META['/'],
    [location.pathname],
  );

  const openCreateModal = (defaults = {}) => {
    setTaskModalState({
      isOpen: true,
      task: null,
      defaultStatus: defaults.status || 'todo',
      defaultProject:
        defaults.project ||
        (projectFilter !== 'all' ? projectFilter : availableProjects[0]),
    });
  };

  const openEditModal = (task) => {
    setTaskModalState({
      isOpen: true,
      task,
      defaultStatus: task.status,
      defaultProject: task.project,
    });
  };

  const closeTaskModal = () => {
    setTaskModalState((prev) => ({ ...prev, isOpen: false, task: null }));
  };

  const handleSaveTask = async (payload) => {
    if (taskModalState.task) {
      await updateTask(taskModalState.task.id, payload);
    } else {
      await createTask(payload);
    }
  };

  const handleQuickStatusChange = async (taskId, nextStatus) => {
    try {
      await updateTask(taskId, { status: nextStatus });
    } catch {
      // Error state is handled inside useTasks
    }
  };

  const handleConfirmDelete = async (taskId) => {
    try {
      await deleteTask(taskId);
      setTaskToDelete(null);
    } catch {
      // Error state is handled inside useTasks
    }
  };

  const handleOpenProjectTasks = (projectName) => {
    setProjectFilter(projectName);
    navigate('/tasks');
  };

  const sharedTaskViewProps = {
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
    onStatusChange: setStatusFilter,
    onPriorityChange: setPriorityFilter,
    onProjectChange: setProjectFilter,
    onSortByChange: setSortBy,
    onSortOrderToggle: () =>
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc')),
    onViewModeChange: setViewMode,
    onClearFilters: clearFilters,
    onRetry: refreshTasks,
    onCreateTask: openCreateModal,
    onEditTask: openEditModal,
    onDeleteTask: setTaskToDelete,
    onTaskStatusChange: handleQuickStatusChange,
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeTaskCount={stats.todo + stats.inProgress}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onNewTask={() => openCreateModal()}
      />

      <div className="main-shell">
        <Header
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onRefresh={refreshTasks}
          isLoading={isLoading}
          onNewTask={() => openCreateModal()}
        />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Dashboard {...sharedTaskViewProps} stats={stats} />}
            />
            <Route
              path="/tasks"
              element={<TasksPage {...sharedTaskViewProps} />}
            />
            <Route
              path="/projects"
              element={
                <ProjectsPage
                  projectSummaries={projectSummaries}
                  isLoading={isLoading}
                  error={error}
                  onRetry={refreshTasks}
                  onOpenProjectTasks={handleOpenProjectTasks}
                  onCreateProjectTask={(projectName) =>
                    openCreateModal({ project: projectName })
                  }
                />
              }
            />
            <Route
              path="/settings"
              element={
                <SettingsPage
                  theme={theme}
                  onSetTheme={setTheme}
                  simulateError={simulateError}
                  onToggleSimulateError={toggleSimulateError}
                  onResetDemoData={resetDemoData}
                  onRefreshTasks={refreshTasks}
                  isLoading={isLoading}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <TaskModal
        isOpen={taskModalState.isOpen}
        initialTask={taskModalState.task}
        defaultStatus={taskModalState.defaultStatus}
        defaultProject={taskModalState.defaultProject}
        availableProjects={availableProjects}
        isSubmitting={isMutating}
        onClose={closeTaskModal}
        onSubmit={handleSaveTask}
      />

      <DeleteConfirmModal
        task={taskToDelete}
        isDeleting={isMutating}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default App;
