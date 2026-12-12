import { Menu, Moon, Plus, RefreshCw, Search, Sun, X } from 'lucide-react';

function Header({
  title,
  subtitle,
  searchQuery,
  onSearchChange,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
  onRefresh,
  isLoading,
  onNewTask,
}) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="icon-button mobile-menu-button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="header-titles">
          <h1>{title}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="header-actions">
        <div className="search-field">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks, tags, projects..."
            aria-label="Search tasks"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <button
          type="button"
          className="icon-button"
          onClick={onRefresh}
          disabled={isLoading}
          aria-label="Refresh tasks"
          title="Refresh tasks"
        >
          <RefreshCw size={18} className={isLoading ? 'spin' : ''} />
        </button>

        <button
          type="button"
          className="icon-button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          type="button"
          className="primary-button header-new-task"
          onClick={onNewTask}
        >
          <Plus size={17} />
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
