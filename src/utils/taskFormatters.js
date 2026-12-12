import { TASK_PRIORITIES, TASK_STATUSES } from '../services/mockData';

const STATUS_LABEL_MAP = Object.fromEntries(
  TASK_STATUSES.map((item) => [item.value, item.label]),
);

const PRIORITY_LABEL_MAP = Object.fromEntries(
  TASK_PRIORITIES.map((item) => [item.value, item.label]),
);

export function getStatusLabel(status) {
  return STATUS_LABEL_MAP[status] || status;
}

export function getPriorityLabel(priority) {
  return PRIORITY_LABEL_MAP[priority] || priority;
}

export function formatDueDate(dueDate) {
  if (!dueDate) {
    return 'No due date';
  }

  const parsed = new Date(`${dueDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return dueDate;
  }

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeTimestamp(isoString) {
  if (!isoString) {
    return '';
  }

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}
