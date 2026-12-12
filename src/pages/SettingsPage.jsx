import {
  AlertTriangle,
  Database,
  Moon,
  RefreshCw,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { API_CONFIG } from '../services/taskService';

function SettingsPage({
  theme,
  onSetTheme,
  simulateError,
  onToggleSimulateError,
  onResetDemoData,
  onRefreshTasks,
  isLoading,
}) {
  return (
    <div className="page-stack settings-grid">
      <article className="panel-card">
        <div className="panel-card-header">
          <div>
            <h2>Appearance</h2>
            <p className="panel-subtitle">
              Choose how DevTask looks on this device.
            </p>
          </div>
        </div>

        <div className="theme-choices" role="group" aria-label="Theme mode">
          <button
            type="button"
            className={`theme-choice-card ${theme === 'light' ? 'active' : ''}`}
            onClick={() => onSetTheme('light')}
          >
            <Sun size={20} />
            <div>
              <strong>Light Mode</strong>
              <span>Crisp neutral workspace</span>
            </div>
          </button>

          <button
            type="button"
            className={`theme-choice-card ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => onSetTheme('dark')}
          >
            <Moon size={20} />
            <div>
              <strong>Dark Mode</strong>
              <span>Low-glare slate surfaces</span>
            </div>
          </button>
        </div>
      </article>

      <article className="panel-card">
        <div className="panel-card-header">
          <div>
            <h2>Mock Store &amp; State Testing</h2>
            <p className="panel-subtitle">
              Tasks persist in browser localStorage through the taskService
              abstraction.
            </p>
          </div>
        </div>

        <div className="settings-actions-list">
          <div className="setting-row">
            <div>
              <strong>Simulate API Error State</strong>
              <p>
                Enable to test how the dashboard surfaces and recovers from
                failed API requests.
              </p>
            </div>

            <button
              type="button"
              className={simulateError ? 'danger-button' : 'secondary-button'}
              onClick={() => onToggleSimulateError(!simulateError)}
              aria-pressed={simulateError}
            >
              <AlertTriangle size={15} />
              <span>{simulateError ? 'Error Mode On' : 'Error Mode Off'}</span>
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Reload Tasks</strong>
              <p>Trigger an async fetch cycle from the task service.</p>
            </div>

            <button
              type="button"
              className="secondary-button"
              onClick={onRefreshTasks}
              disabled={isLoading}
            >
              <RefreshCw size={15} className={isLoading ? 'spin' : ''} />
              <span>Reload</span>
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Reset Demo Tasks</strong>
              <p>Restore the initial sample tasks in localStorage.</p>
            </div>

            <button
              type="button"
              className="secondary-button"
              onClick={onResetDemoData}
              disabled={isLoading}
            >
              <RotateCcw size={15} />
              <span>Reset Data</span>
            </button>
          </div>
        </div>
      </article>

      <article className="panel-card">
        <div className="panel-card-header">
          <div>
            <h2>Backend Integration Status</h2>
            <p className="panel-subtitle">
              Ready for Codex to wire up server/ REST endpoints.
            </p>
          </div>
          <span className="status-chip">
            <Database size={14} />
            <span>
              {API_CONFIG.USE_MOCK_ADAPTER ? 'Mock Adapter' : 'Live REST API'}
            </span>
          </span>
        </div>

        <ul className="contract-summary-list">
          <li>
            <code>GET /api/tasks</code> — List tasks with optional query filters
          </li>
          <li>
            <code>POST /api/tasks</code> — Create task and return Task DTO
          </li>
          <li>
            <code>PATCH /api/tasks/:id</code> — Update task fields or status
          </li>
          <li>
            <code>DELETE /api/tasks/:id</code> — Remove task by ID
          </li>
        </ul>
      </article>
    </div>
  );
}

export default SettingsPage;
