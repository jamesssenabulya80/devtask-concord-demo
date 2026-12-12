import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_PROJECTS } from '../services/mockData';
import {
  getSimulateApiError,
  setSimulateApiError,
  taskService,
} from '../services/taskService';

const PRIORITY_RANK = {
  high: 3,
  medium: 2,
  low: 1,
};

const STATUS_RANK = {
  in_progress: 3,
  todo: 2,
  completed: 1,
};

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isTaskOverdue(task) {
  if (!task?.dueDate || task.status === 'completed') {
    return false;
  }
  return task.dueDate < getTodayDateString();
}

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState(null);
  const [simulateError, setSimulateErrorState] = useState(getSimulateApiError);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await taskService.listTasks();
      setTasks(response.tasks);
    } catch (err) {
      setError(err.message || 'Failed to load tasks.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    taskService
      .listTasks()
      .then((response) => {
        if (!active) return;
        setTasks(response.tasks);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load tasks.');
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const createTask = useCallback(async (payload) => {
    setIsMutating(true);
    setError(null);
    try {
      const { task } = await taskService.createTask(payload);
      setTasks((prev) => [task, ...prev]);
      return task;
    } catch (err) {
      const message = err.message || 'Failed to create task.';
      setError(message);
      throw err;
    } finally {
      setIsMutating(false);
    }
  }, []);

  const updateTask = useCallback(async (id, payload) => {
    setIsMutating(true);
    setError(null);
    try {
      const { task } = await taskService.updateTask(id, payload);
      setTasks((prev) => prev.map((item) => (item.id === id ? task : item)));
      return task;
    } catch (err) {
      const message = err.message || 'Failed to update task.';
      setError(message);
      throw err;
    } finally {
      setIsMutating(false);
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    setIsMutating(true);
    setError(null);
    try {
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      const message = err.message || 'Failed to delete task.';
      setError(message);
      throw err;
    } finally {
      setIsMutating(false);
    }
  }, []);

  const resetDemoData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await taskService.resetDemoData();
      setTasks(response.tasks);
    } catch (err) {
      setError(err.message || 'Failed to reset demo data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleSimulateError = useCallback((enabled) => {
    setSimulateApiError(enabled);
    setSimulateErrorState(Boolean(enabled));
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setProjectFilter('all');
  }, []);

  const availableProjects = useMemo(() => {
    const names = new Set(DEFAULT_PROJECTS);
    tasks.forEach((task) => {
      if (task.project) {
        names.add(task.project);
      }
    });
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matching = tasks.filter((task) => {
      if (statusFilter !== 'all' && task.status !== statusFilter) {
        return false;
      }
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
        return false;
      }
      if (projectFilter !== 'all' && task.project !== projectFilter) {
        return false;
      }
      if (query) {
        const haystack = [
          task.title,
          task.description,
          task.project,
          task.assignee,
          ...(task.tags || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const direction = sortOrder === 'asc' ? 1 : -1;

    return [...matching].sort((a, b) => {
      let comparison;

      if (sortBy === 'priority') {
        comparison =
          (PRIORITY_RANK[a.priority] || 0) - (PRIORITY_RANK[b.priority] || 0);
      } else if (sortBy === 'status') {
        comparison =
          (STATUS_RANK[a.status] || 0) - (STATUS_RANK[b.status] || 0);
      } else if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) {
          comparison = 0;
        } else if (!a.dueDate) {
          return 1;
        } else if (!b.dueDate) {
          return -1;
        } else {
          comparison = a.dueDate.localeCompare(b.dueDate);
        }
      } else if (sortBy === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else {
        comparison = (a.updatedAt || '').localeCompare(b.updatedAt || '');
      }

      if (comparison === 0) {
        return (b.updatedAt || '').localeCompare(a.updatedAt || '');
      }
      return comparison * direction;
    });
  }, [
    tasks,
    searchQuery,
    statusFilter,
    priorityFilter,
    projectFilter,
    sortBy,
    sortOrder,
  ]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const todo = tasks.filter((t) => t.status === 'todo').length;
    const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const highPriority = tasks.filter(
      (t) => t.priority === 'high' && t.status !== 'completed',
    ).length;
    const overdue = tasks.filter((t) => isTaskOverdue(t)).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      todo,
      inProgress,
      completed,
      highPriority,
      overdue,
      completionRate,
    };
  }, [tasks]);

  const projectSummaries = useMemo(() => {
    const map = new Map();

    availableProjects.forEach((name) => {
      map.set(name, {
        name,
        total: 0,
        todo: 0,
        inProgress: 0,
        completed: 0,
        highPriority: 0,
        completionRate: 0,
      });
    });

    tasks.forEach((task) => {
      const name = task.project || 'Core Platform';
      if (!map.has(name)) {
        map.set(name, {
          name,
          total: 0,
          todo: 0,
          inProgress: 0,
          completed: 0,
          highPriority: 0,
          completionRate: 0,
        });
      }
      const entry = map.get(name);
      entry.total += 1;
      if (task.status === 'todo') entry.todo += 1;
      if (task.status === 'in_progress') entry.inProgress += 1;
      if (task.status === 'completed') entry.completed += 1;
      if (task.priority === 'high' && task.status !== 'completed') {
        entry.highPriority += 1;
      }
    });

    return Array.from(map.values())
      .map((entry) => ({
        ...entry,
        completionRate:
          entry.total > 0 ? Math.round((entry.completed / entry.total) * 100) : 0,
      }))
      .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  }, [tasks, availableProjects]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'all' ||
    priorityFilter !== 'all' ||
    projectFilter !== 'all';

  return {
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
    clearError: () => setError(null),
    refreshTasks: fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    resetDemoData,
    toggleSimulateError,
  };
}
