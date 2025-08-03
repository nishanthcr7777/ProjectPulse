import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const navigationItems = [
    { 
      label: 'Dashboard', 
      path: '/dashboard', 
      icon: 'LayoutDashboard',
      tooltip: 'Project overview and status'
    },
    { 
      label: 'Tasks', 
      path: '/task-board', 
      icon: 'CheckSquare',
      tooltip: 'Task management board'
    },
    { 
      label: 'Agents', 
      path: '/agents-overview', 
      icon: 'Bot',
      tooltip: 'AI agent management',
      children: [
        { label: 'Overview', path: '/agents-overview', icon: 'Grid3X3' },
        { label: 'Agent Detail', path: '/agent-detail', icon: 'Settings' }
      ]
    },
    { 
      label: 'Team', 
      path: '/team-management', 
      icon: 'Users',
      tooltip: 'Team collaboration tools'
    },
    { 
      label: 'Insights', 
      path: '/insights-analytics', 
      icon: 'BarChart3',
      tooltip: 'Analytics and reporting'
    }
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const isActivePath = (path) => {
    return location.pathname === path || 
           (path === '/agents-overview' && location.pathname === '/agent-detail');
  };

  const isAgentsSection = () => {
    return location.pathname === '/agents-overview' || location.pathname === '/agent-detail';
  };

  if (isMobile) {
    return null; // Mobile navigation handled by Header component
  }

  return (
    <aside className={`fixed left-0 top-0 h-full bg-background border-r border-border shadow-elevation-1 z-40 transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-60'
    }`}>
      <div className="flex flex-col h-full">
        {/* Logo Section */}
        <div className="flex items-center h-16 px-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="Zap" size={18} color="white" />
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <h1 className="text-lg font-semibold text-primary truncate">ProjectPulse AI</h1>
              </div>
            )}
          </div>
          
          {!isCollapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="ml-auto w-8 h-8"
            >
              <Icon name="ChevronLeft" size={16} />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navigationItems?.map((item) => (
            <div key={item?.path}>
              <div className="relative group">
                <button
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-smooth group ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-elevation-1'
                      : 'text-foreground hover:bg-muted hover:scale-[1.02]'
                  }`}
                >
                  <Icon 
                    name={item?.icon} 
                    size={18} 
                    className="flex-shrink-0"
                  />
                  {!isCollapsed && (
                    <span className="font-medium truncate">{item?.label}</span>
                  )}
                </button>
                
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md shadow-elevation-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    {item?.tooltip}
                  </div>
                )}
              </div>

              {/* Agents Submenu */}
              {item?.children && !isCollapsed && isAgentsSection() && (
                <div className="ml-6 mt-2 space-y-1">
                  {item?.children?.map((child) => (
                    <button
                      key={child?.path}
                      onClick={() => handleNavigation(child?.path)}
                      className={`w-full flex items-center space-x-3 px-3 py-1.5 rounded-md text-left text-sm transition-smooth ${
                        isActivePath(child?.path)
                          ? 'bg-accent text-accent-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      <Icon name={child?.icon} size={14} />
                      <span>{child?.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Collapse Toggle (when expanded) */}
        {isCollapsed && (
          <div className="p-4 border-t border-border">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="w-full"
            >
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        )}

        {/* Footer */}
        {!isCollapsed && (
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-3 text-sm text-muted-foreground">
              <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                <Icon name="User" size={12} />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">Demo User</p>
                <p className="text-xs truncate">demo@projectpulse.ai</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;