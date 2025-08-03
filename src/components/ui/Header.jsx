import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ onSidebarToggle, isSidebarCollapsed = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Tasks', path: '/task-board', icon: 'CheckSquare' },
    { label: 'Agents', path: '/agents-overview', icon: 'Bot' },
    { label: 'Team', path: '/team-management', icon: 'Users' },
    { label: 'Insights', path: '/insights-analytics', icon: 'BarChart3' }
  ];

  const moreItems = [
    { label: 'Settings', path: '/settings', icon: 'Settings' },
    { label: 'Help', path: '/help', icon: 'HelpCircle' },
    { label: 'Admin', path: '/admin', icon: 'Shield' }
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
    setMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location.pathname === path || 
           (path === '/agents-overview' && location.pathname === '/agent-detail');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-elevation-1">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Left Section - Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onSidebarToggle}
              className="lg:hidden"
            >
              <Icon name="Menu" size={20} />
            </Button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={18} color="white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-primary">ProjectPulse AI</h1>
              </div>
            </div>
          </div>

          {/* Center Section - Primary Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Button
                key={item?.path}
                variant={isActivePath(item?.path) ? "default" : "ghost"}
                size="sm"
                onClick={() => handleNavigation(item?.path)}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={16}
                className="transition-smooth"
              >
                {item?.label}
              </Button>
            ))}
          </nav>

          {/* Right Section - Actions and More Menu */}
          <div className="flex items-center space-x-2">
            {/* More Menu (Desktop) */}
            <div className="hidden lg:block relative">
              <Button
                variant="ghost"
                size="sm"
                iconName="MoreHorizontal"
                iconSize={16}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                More
              </Button>
              
              {mobileMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevation-2 py-2 z-50">
                  {moreItems?.map((item) => (
                    <button
                      key={item?.path}
                      onClick={() => handleNavigation(item?.path)}
                      className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name={item?.icon} size={16} />
                      <span>{item?.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Profile */}
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 rounded-full bg-muted"
            >
              <Icon name="User" size={16} />
            </Button>
          </div>
        </div>
      </header>
      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm">
          <div className="fixed inset-y-0 right-0 w-64 bg-background border-l border-border shadow-elevation-3 animate-slide-in">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold">Navigation</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            
            <nav className="p-4 space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-smooth ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span className="font-medium">{item?.label}</span>
                </button>
              ))}
              
              <div className="pt-4 mt-4 border-t border-border">
                <p className="text-xs font-medium text-muted-foreground mb-2 px-3">MORE</p>
                {moreItems?.map((item) => (
                  <button
                    key={item?.path}
                    onClick={() => handleNavigation(item?.path)}
                    className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left text-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name={item?.icon} size={18} />
                    <span>{item?.label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>
        </div>
      )}
      {/* Click outside overlay to close */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;