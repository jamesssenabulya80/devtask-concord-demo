import {
  LayoutDashboard,
  ListTodo,
  FolderKanban,
  Settings,
  Plus,
  ChevronLeft,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const navigationItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "My Tasks",
      icon: ListTodo,
    },
    {
      name: "Projects",
      icon: FolderKanban,
    },
  ];

  return (
    <aside className="sidebar">
      {/* Brand section */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <ListTodo size={22} />
        </div>

        <h2>DevTask</h2>

        <button className="collapse-button">
          <ChevronLeft size={18} />
        </button>
      </div>

      {/* Create task button */}
      <button className="create-task-button">
        <Plus size={18} />
        <span>New Task</span>
      </button>

      {/* Navigation */}
      <nav className="sidebar-navigation">
        <p className="navigation-label">WORKSPACE</p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="sidebar-bottom">
        <button
          className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
          onClick={() => setActivePage("Settings")}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="sidebar-profile">
          <div className="profile-avatar">J</div>

          <div className="profile-information">
            <h4>James</h4>
            <p>Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
