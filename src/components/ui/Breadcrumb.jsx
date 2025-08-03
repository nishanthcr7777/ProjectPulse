import React from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();

  const getBreadcrumbs = () => {
    const path = location.pathname;
    
    const breadcrumbMap = {
      '/dashboard': [
        { label: 'Dashboard', path: '/dashboard', isActive: true }
      ],
      '/task-board': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Tasks', path: '/task-board', isActive: true }
      ],
      '/agents-overview': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Agents', path: '/agents-overview', isActive: true }
      ],
      '/agent-detail': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Agents', path: '/agents-overview', isActive: false },
        { label: 'Agent Detail', path: '/agent-detail', isActive: true }
      ],
      '/team-management': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Team', path: '/team-management', isActive: true }
      ],
      '/insights-analytics': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Insights', path: '/insights-analytics', isActive: true }
      ]
    };

    return breadcrumbMap?.[path] || [
      { label: 'Dashboard', path: '/dashboard', isActive: true }
    ];
  };

  const breadcrumbs = getBreadcrumbs();

  const handleNavigation = (path) => {
    if (path !== location.pathname) {
      window.location.href = path;
    }
  };

  if (breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs?.map((crumb, index) => (
          <li key={crumb?.path} className="flex items-center space-x-2">
            {index > 0 && (
              <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
            )}
            
            {crumb?.isActive ? (
              <span className="font-medium text-foreground" aria-current="page">
                {crumb?.label}
              </span>
            ) : (
              <button
                onClick={() => handleNavigation(crumb?.path)}
                className="hover:text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm px-1 py-0.5"
              >
                {crumb?.label}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;