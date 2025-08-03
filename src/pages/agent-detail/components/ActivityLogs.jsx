import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityLogs = ({ agentId, onNewLog }) => {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isGenerating, setIsGenerating] = useState(false);

  const initialLogs = [
    {
      id: 1,
      type: 'task_completion',
      title: 'Task Optimization Complete',
      description: 'Successfully optimized database query performance for user authentication module',
      timestamp: new Date(Date.now() - 300000),
      priority: 'high',
      impact: 'positive'
    },
    {
      id: 2,
      type: 'risk_assessment',
      title: 'Risk Mitigation Applied',
      description: 'Identified potential security vulnerability in API endpoint and applied automated patch',
      timestamp: new Date(Date.now() - 600000),
      priority: 'critical',
      impact: 'positive'
    },
    {
      id: 3,
      type: 'collaboration',
      title: 'Team Coordination',
      description: 'Coordinated with Design Agent to resolve UI/UX inconsistencies in checkout flow',
      timestamp: new Date(Date.now() - 900000),
      priority: 'medium',
      impact: 'neutral'
    },
    {
      id: 4,
      type: 'analysis',
      title: 'Performance Analysis',
      description: 'Analyzed system performance metrics and recommended infrastructure scaling',
      timestamp: new Date(Date.now() - 1200000),
      priority: 'medium',
      impact: 'positive'
    },
    {
      id: 5,
      type: 'decision',
      title: 'Resource Allocation',
      description: 'Reallocated computing resources to handle increased traffic during peak hours',
      timestamp: new Date(Date.now() - 1500000),
      priority: 'high',
      impact: 'positive'
    }
  ];

  useEffect(() => {
    setLogs(initialLogs);
  }, []);

  const filterOptions = [
    { value: 'all', label: 'All Activities', icon: 'List' },
    { value: 'task_completion', label: 'Task Completion', icon: 'CheckCircle' },
    { value: 'risk_assessment', label: 'Risk Assessment', icon: 'Shield' },
    { value: 'collaboration', label: 'Collaboration', icon: 'Users' },
    { value: 'analysis', label: 'Analysis', icon: 'BarChart3' },
    { value: 'decision', label: 'Decisions', icon: 'Brain' }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'task_completion': return 'CheckCircle';
      case 'risk_assessment': return 'Shield';
      case 'collaboration': return 'Users';
      case 'analysis': return 'BarChart3';
      case 'decision': return 'Brain';
      default: return 'Activity';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'task_completion': return 'text-success bg-success/10';
      case 'risk_assessment': return 'text-error bg-error/10';
      case 'collaboration': return 'text-accent bg-accent/10';
      case 'analysis': return 'text-warning bg-warning/10';
      case 'decision': return 'text-primary bg-primary/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'text-error';
      case 'high': return 'text-warning';
      case 'medium': return 'text-accent';
      case 'low': return 'text-muted-foreground';
      default: return 'text-foreground';
    }
  };

  const generateNewLog = () => {
    setIsGenerating(true);
    
    const newLogTemplates = [
      {
        type: 'task_completion',
        title: 'Code Review Completed',
        description: 'Reviewed and approved 3 pull requests with automated testing validation',
        priority: 'medium',
        impact: 'positive'
      },
      {
        type: 'risk_assessment',
        title: 'Security Scan Complete',
        description: 'Performed comprehensive security audit and resolved 2 medium-risk vulnerabilities',
        priority: 'high',
        impact: 'positive'
      },
      {
        type: 'collaboration',
        title: 'Cross-team Sync',
        description: 'Synchronized project timeline with QA team and updated delivery estimates',
        priority: 'medium',
        impact: 'neutral'
      },
      {
        type: 'analysis',
        title: 'Performance Optimization',
        description: 'Analyzed application bottlenecks and implemented caching strategy',
        priority: 'high',
        impact: 'positive'
      },
      {
        type: 'decision',
        title: 'Architecture Decision',
        description: 'Selected microservices architecture for new feature development',
        priority: 'critical',
        impact: 'positive'
      }
    ];

    setTimeout(() => {
      const template = newLogTemplates?.[Math.floor(Math.random() * newLogTemplates?.length)];
      const newLog = {
        id: Date.now(),
        ...template,
        timestamp: new Date(),
        isNew: true
      };

      setLogs(prevLogs => [newLog, ...prevLogs]);
      setIsGenerating(false);
      
      if (onNewLog) {
        onNewLog(newLog);
      }

      // Remove the "new" flag after animation
      setTimeout(() => {
        setLogs(prevLogs => 
          prevLogs?.map(log => 
            log?.id === newLog?.id ? { ...log, isNew: false } : log
          )
        );
      }, 2000);
    }, 1500);
  };

  const filteredLogs = filter === 'all' ? logs : logs?.filter(log => log?.type === filter);

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Activity Logs</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={generateNewLog}
          loading={isGenerating}
          iconName="Plus"
          iconPosition="left"
          iconSize={14}
        >
          Generate Action
        </Button>
      </div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterOptions?.map((option) => (
          <button
            key={option?.value}
            onClick={() => setFilter(option?.value)}
            className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium transition-smooth ${
              filter === option?.value
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            <Icon name={option?.icon} size={12} className="mr-1" />
            {option?.label}
          </button>
        ))}
      </div>
      {/* Logs List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredLogs?.map((log) => (
          <div
            key={log?.id}
            className={`p-4 border border-border rounded-lg transition-all duration-500 ${
              log?.isNew ? 'bg-accent/5 border-accent animate-pulse' : 'bg-background hover:bg-muted/50'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getTypeColor(log?.type)}`}>
                <Icon name={getTypeIcon(log?.type)} size={14} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-foreground truncate">{log?.title}</h4>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-medium ${getPriorityColor(log?.priority)}`}>
                      {log?.priority?.toUpperCase()}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatTime(log?.timestamp)}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{log?.description}</p>
                
                {log?.impact && (
                  <div className="flex items-center mt-2">
                    <Icon 
                      name={log?.impact === 'positive' ? 'TrendingUp' : log?.impact === 'negative' ? 'TrendingDown' : 'Minus'} 
                      size={12} 
                      className={`mr-1 ${
                        log?.impact === 'positive' ? 'text-success' : 
                        log?.impact === 'negative' ? 'text-error' : 'text-muted-foreground'
                      }`}
                    />
                    <span className={`text-xs ${
                      log?.impact === 'positive' ? 'text-success' : 
                      log?.impact === 'negative' ? 'text-error' : 'text-muted-foreground'
                    }`}>
                      {log?.impact?.charAt(0)?.toUpperCase() + log?.impact?.slice(1)} Impact
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredLogs?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Activity" size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No activities found for the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default ActivityLogs;