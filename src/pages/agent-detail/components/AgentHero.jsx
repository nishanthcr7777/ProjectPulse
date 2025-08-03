import React from 'react';
import Icon from '../../../components/AppIcon';


const AgentHero = ({ agent }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success bg-success/10';
      case 'idle': return 'text-warning bg-warning/10';
      case 'offline': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'Activity';
      case 'idle': return 'Clock';
      case 'offline': return 'CircleSlash';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-elevation-1">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Agent Info */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <Icon name={agent?.icon} size={32} color="white" />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-background flex items-center justify-center ${getStatusColor(agent?.status)}`}>
              <Icon name={getStatusIcon(agent?.status)} size={12} />
            </div>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-foreground">{agent?.name}</h1>
            <p className="text-muted-foreground">{agent?.role}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(agent?.status)}`}>
                <Icon name={getStatusIcon(agent?.status)} size={12} className="mr-1" />
                {agent?.status?.charAt(0)?.toUpperCase() + agent?.status?.slice(1)}
              </span>
              <span className="text-xs text-muted-foreground">
                Last active: {agent?.lastActive}
              </span>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{agent?.metrics?.tasksCompleted}</div>
            <div className="text-xs text-muted-foreground">Tasks Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{agent?.metrics?.successRate}%</div>
            <div className="text-xs text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{agent?.metrics?.efficiency}</div>
            <div className="text-xs text-muted-foreground">Efficiency Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{agent?.metrics?.riskMitigation}</div>
            <div className="text-xs text-muted-foreground">Risk Mitigation</div>
          </div>
        </div>
      </div>
      {/* Agent Description */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-foreground leading-relaxed">{agent?.description}</p>
      </div>
    </div>
  );
};

export default AgentHero;