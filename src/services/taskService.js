import { INITIAL_MOCK_TASKS, TASK_PRIORITIES, TASK_STATUSES } from './mockData';

const STORAGE_KEY = 'devtask.tasks.v1';
const SIMULATED_DELAY_MS = 220;

const VALID_STATUSES = new Set(TASK_STATUSES.map((item) => item.value));
const VALID_PRIORITIES = new Set(TASK_PRIORITIES.map((item) => item.value));

let simulateErrorMode = false;

/**
 * Configuration reserved for future backend integration (see API_CONTRACT.md).
 * Switch USE_MOCK_ADAPTER to false once Codex exposes /api/tasks endpoints.
 */
export const API_CONFIG = {
  USE_MOCK_ADAPTER: true,
  BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',
};

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cloneTasks(tasks) {
  return tasks.map((task) => ({
    ...task,
    tags: Array.isArray(task.tags) ? [...task.tags] : [],
  }));
}

function readStoredTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = cloneTasks(INITIAL_MOCK_TASKS);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Corrupted local task store');
    }

    return parsed;
  } catch {
    const fallback = cloneTasks(INITIAL_MOCK_TASKS);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    } catch {
      // Ignore storage quota errors and operate on the in-memory fallback.
    }
    return fallback;
  }
}

function writeStoredTasks(tasks) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function assertNetworkHealthy() {
  if (simulateErrorMode) {
    const error = new Error(
      'Simulated API error: could not reach the DevTask service. Disable simulated errors in Settings or retry.',
    );
    error.code = 'SIMULATED_SERVICE_ERROR';
    throw error;
  }
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags
      .map((tag) => String(tag).trim())
      .filter(Boolean)
      .slice(0, 8);
  }
  if (typeof tags === 'string') {
    return tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
      .slice(0, 8);
  }
  return [];
}

function validateAndSanitizePayload(payload, { isUpdate = false } = {}) {
  const result = {};

  if (!isUpdate || Object.hasOwn(payload, 'title')) {
    const title = typeof payload.title === 'string' ? payload.title.trim() : '';
    if (!title) {
      throw new Error('Task title is required.');
    }
    if (title.length > 120) {
      throw new Error('Task title must be 120 characters or fewer.');
    }
    result.title = title;
  }

  if (!isUpdate || Object.hasOwn(payload, 'description')) {
    result.description =
      typeof payload.description === 'string' ? payload.description.trim() : '';
  }

  if (!isUpdate || Object.hasOwn(payload, 'status')) {
    const status = payload.status || 'todo';
    if (!VALID_STATUSES.has(status)) {
      throw new Error(`Invalid task status: ${status}`);
    }
    result.status = status;
  }

  if (!isUpdate || Object.hasOwn(payload, 'priority')) {
    const priority = payload.priority || 'medium';
    if (!VALID_PRIORITIES.has(priority)) {
      throw new Error(`Invalid task priority: ${priority}`);
    }
    result.priority = priority;
  }

  if (!isUpdate || Object.hasOwn(payload, 'project')) {
    const project =
      typeof payload.project === 'string' && payload.project.trim()
        ? payload.project.trim()
        : 'Core Platform';
    result.project = project;
  }

  if (!isUpdate || Object.hasOwn(payload, 'dueDate')) {
    result.dueDate = payload.dueDate ? String(payload.dueDate) : null;
  }

  if (!isUpdate || Object.hasOwn(payload, 'tags')) {
    result.tags = normalizeTags(payload.tags);
  }

  if (!isUpdate || Object.hasOwn(payload, 'assignee')) {
    const assignee =
      typeof payload.assignee === 'string' && payload.assignee.trim()
        ? payload.assignee.trim()
        : 'James';
    result.assignee = assignee;
  }

  return result;
}

function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `tsk_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `tsk_${Date.now().toString(36)}`;
}

export function setSimulateApiError(enabled) {
  simulateErrorMode = Boolean(enabled);
}

export function getSimulateApiError() {
  return simulateErrorMode;
}

/**
 * Task service boundary.
 * Components and hooks call these async methods without knowing whether data
 * comes from localStorage (mock mode) or REST endpoints (/api/tasks).
 */
export const taskService = {
  async listTasks() {
    await wait(SIMULATED_DELAY_MS);
    assertNetworkHealthy();
    const tasks = readStoredTasks();
    return {
      tasks: cloneTasks(tasks),
      total: tasks.length,
    };
  },

  async getTask(id) {
    await wait(120);
    assertNetworkHealthy();
    const tasks = readStoredTasks();
    const task = tasks.find((item) => item.id === id);
    if (!task) {
      throw new Error(`Task "${id}" was not found.`);
    }
    return { task: { ...task, tags: [...(task.tags || [])] } };
  },

  async createTask(payload) {
    await wait(SIMULATED_DELAY_MS);
    assertNetworkHealthy();
    const clean = validateAndSanitizePayload(payload, { isUpdate: false });
    const now = new Date().toISOString();

    const newTask = {
      id: generateTaskId(),
      ...clean,
      createdAt: now,
      updatedAt: now,
    };

    const tasks = readStoredTasks();
    const nextTasks = [newTask, ...tasks];
    writeStoredTasks(nextTasks);

    return { task: { ...newTask, tags: [...newTask.tags] } };
  },

  async updateTask(id, payload) {
    await wait(160);
    assertNetworkHealthy();
    const tasks = readStoredTasks();
    const index = tasks.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Task "${id}" was not found.`);
    }

    const clean = validateAndSanitizePayload(payload, { isUpdate: true });
    const updatedTask = {
      ...tasks[index],
      ...clean,
      updatedAt: new Date().toISOString(),
    };

    const nextTasks = [...tasks];
    nextTasks[index] = updatedTask;
    writeStoredTasks(nextTasks);

    return { task: { ...updatedTask, tags: [...(updatedTask.tags || [])] } };
  },

  async deleteTask(id) {
    await wait(160);
    assertNetworkHealthy();
    const tasks = readStoredTasks();
    const exists = tasks.some((item) => item.id === id);

    if (!exists) {
      throw new Error(`Task "${id}" was not found.`);
    }

    const nextTasks = tasks.filter((item) => item.id !== id);
    writeStoredTasks(nextTasks);

    return { deleted: true, id };
  },

  async resetDemoData() {
    await wait(SIMULATED_DELAY_MS);
    assertNetworkHealthy();
    const seeded = cloneTasks(INITIAL_MOCK_TASKS);
    writeStoredTasks(seeded);
    return { tasks: seeded, total: seeded.length };
  },
};
