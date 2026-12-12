export const TASK_STATUSES = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export const TASK_PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const DEFAULT_PROJECTS = [
  'Core Platform',
  'Design System',
  'API & Backend',
  'Growth & Docs',
];

export const INITIAL_MOCK_TASKS = [
  {
    id: 'tsk_01',
    title: 'Design responsive dashboard shell and sidebar',
    description:
      'Build collapsible desktop navigation, mobile drawer support, and clean theme-aware tokens.',
    status: 'completed',
    priority: 'high',
    project: 'Core Platform',
    dueDate: '2026-12-11',
    tags: ['frontend', 'layout'],
    assignee: 'James',
    createdAt: '2026-12-08T09:00:00.000Z',
    updatedAt: '2026-12-11T16:40:00.000Z',
  },
  {
    id: 'tsk_02',
    title: 'Implement localStorage task service adapter',
    description:
      'Isolate CRUD persistence behind async taskService methods so Codex can swap in REST endpoints later.',
    status: 'in_progress',
    priority: 'high',
    project: 'Core Platform',
    dueDate: '2026-12-13',
    tags: ['architecture', 'services'],
    assignee: 'James',
    createdAt: '2026-12-09T11:20:00.000Z',
    updatedAt: '2026-12-12T10:15:00.000Z',
  },
  {
    id: 'tsk_03',
    title: 'Define REST endpoints in API_CONTRACT.md',
    description:
      'Document Task DTO shape, query filters, error envelopes, and status codes for backend handoff.',
    status: 'completed',
    priority: 'medium',
    project: 'API & Backend',
    dueDate: '2026-12-12',
    tags: ['docs', 'api'],
    assignee: 'James',
    createdAt: '2026-12-09T14:00:00.000Z',
    updatedAt: '2026-12-12T09:30:00.000Z',
  },
  {
    id: 'tsk_04',
    title: 'Add Express task CRUD routes and validation',
    description:
      'Implement GET, POST, PATCH, and DELETE /api/tasks endpoints inside server/ matching API_CONTRACT.md.',
    status: 'todo',
    priority: 'high',
    project: 'API & Backend',
    dueDate: '2026-12-16',
    tags: ['backend', 'express'],
    assignee: 'Codex',
    createdAt: '2026-12-10T08:45:00.000Z',
    updatedAt: '2026-12-10T08:45:00.000Z',
  },
  {
    id: 'tsk_05',
    title: 'Audit light and dark mode contrast tokens',
    description:
      'Verify WCAG AA contrast across badges, muted labels, form borders, and active navigation states.',
    status: 'in_progress',
    priority: 'medium',
    project: 'Design System',
    dueDate: '2026-12-14',
    tags: ['a11y', 'theming'],
    assignee: 'James',
    createdAt: '2026-12-10T13:10:00.000Z',
    updatedAt: '2026-12-12T11:05:00.000Z',
  },
  {
    id: 'tsk_06',
    title: 'Create skeleton loading and error recovery states',
    description:
      'Provide smooth shimmer placeholders, empty search states, and retryable error banners.',
    status: 'in_progress',
    priority: 'medium',
    project: 'Design System',
    dueDate: '2026-12-15',
    tags: ['ux', 'components'],
    assignee: 'James',
    createdAt: '2026-12-11T09:30:00.000Z',
    updatedAt: '2026-12-12T08:20:00.000Z',
  },
  {
    id: 'tsk_07',
    title: 'Finalize onboarding checklist copy',
    description:
      'Refresh empty-state tips and keyboard shortcut hints for first-time DevTask workspace users.',
    status: 'todo',
    priority: 'low',
    project: 'Growth & Docs',
    dueDate: '2026-12-21',
    tags: ['copy', 'onboarding'],
    assignee: 'James',
    createdAt: '2026-12-11T15:00:00.000Z',
    updatedAt: '2026-12-11T15:00:00.000Z',
  },
  {
    id: 'tsk_08',
    title: 'Resolve stale cache key on filter reset',
    description:
      'Ensure clearing project and priority filters immediately restores the full sorted task collection.',
    status: 'todo',
    priority: 'high',
    project: 'Core Platform',
    dueDate: '2026-12-10',
    tags: ['bug', 'state'],
    assignee: 'James',
    createdAt: '2026-12-08T17:15:00.000Z',
    updatedAt: '2026-12-11T18:00:00.000Z',
  },
  {
    id: 'tsk_09',
    title: 'Prepare release notes for v0.1 frontend milestone',
    description:
      'Summarize implemented dashboard views, local mock persistence, and next backend milestones.',
    status: 'todo',
    priority: 'low',
    project: 'Growth & Docs',
    dueDate: null,
    tags: ['release'],
    assignee: 'James',
    createdAt: '2026-12-12T07:50:00.000Z',
    updatedAt: '2026-12-12T07:50:00.000Z',
  },
];
