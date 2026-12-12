import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ListTodo,
  FolderKanban,
  Settings,
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

function Sidebar({
  activeTaskCount = 0,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
  onNewTask,
}) {
  const navigationItems = [
    {
      name: 'Dashboard',
      to: '/',
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: 'My Tasks',
      to: '/tasks',
      icon: ListTodo,
      badge: activeTaskCount > 0 ? activeTaskCount : null,
    },
    {
      name: 'Projects',
      to: '/projects',
      icon: FolderKanban,
    },
  ];

  const handleNavClick = () => {
    if (isMobileOpen) {
      onCloseMobile();
    }
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${
          isMobileOpen ? 'mobile-open' : ''
        }`}
        aria-label="Primary sidebar navigation"
      >
        {/* Brand section */}
        <div className="sidebar-brand">
          <div className="brand-icon" aria-hidden="true">
            <ListTodo size={20} />
          </div>

          <div className="brand-text">
            <h2>DevTask</h2>
            <span className="brand-tag">Workspace</span>
          </div>

          <button
            type="button"
            className="collapse-button desktop-only"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>

          <button
            type="button"
            className="collapse-button mobile-only"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Create task button */}
        <button
          type="button"
          className="create-task-button"
          onClick={() => {
            onNewTask();
            handleNavClick();
          }}
          title="New Task"
        >
          <Plus size={18} />
          <span>New Task</span>
        </button>

        {/* Navigation */}
        <nav className="sidebar-navigation" aria-label="Workspace">
          <p className="navigation-label">WORKSPACE</p>

          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.to}
                end={item.end}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
                title={item.name}
              >
                <Icon size={19} className="nav-icon" />
                <span className="nav-label">{item.name}</span>
                {item.badge !== undefined && item.badge !== null && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="sidebar-bottom">
          <NavLink
            to="/settings"
            onClick={handleNavClick}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title="Settings"
          >
            <Settings size={19} className="nav-icon" />
            <span className="nav-label">Settings</span>
          </NavLink>

          <div className="sidebar-profile">
            <div className="profile-avatar" aria-hidden="true">
              J
            </div>

            <div className="profile-information">
              <h4>James</h4>
              <p>Free Plan</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
