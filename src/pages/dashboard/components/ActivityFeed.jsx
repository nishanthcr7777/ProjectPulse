import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import { motion, AnimatePresence } from 'framer-motion';

const ActivityFeed = ({ onNewActivity }) => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'task_completed',
      message: 'AI Agent completed task "Database optimization"',
      user: 'Agent Alpha',
      timestamp: new Date(Date.now() - 300000),
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      id: 2,
      type: 'risk_detected',
      message: 'Risk detected in "Frontend deployment" - Auto-mitigation initiated',
      user: 'Agent Beta',
      timestamp: new Date(Date.now() - 600000),
      icon: 'AlertTriangle',
      color: 'warning'
    },
    {
      id: 3,
      type: 'task_assigned',
      message: 'New task assigned to development team',
      user: 'Agent Gamma',
      timestamp: new Date(Date.now() - 900000),
      icon: 'UserPlus',
      color: 'primary'
    },
    {
      id: 4,
      type: 'optimization',
      message: 'Resource allocation optimized - 15% efficiency gain',
      user: 'Agent Delta',
      timestamp: new Date(Date.now() - 1200000),
      icon: 'Zap',
      color: 'accent'
    },
    {
      id: 5,
      type: 'collaboration',
      message: 'Cross-team collaboration initiated for critical path',
      user: 'Agent Alpha',
      timestamp: new Date(Date.now() - 1500000),
      icon: 'Users',
      color: 'secondary'
    }
  ]);

  const generateRandomActivity = () => {
    const activityTypes = [
      {
        type: 'task_completed',
        messages: [
          'AI Agent completed task "API integration testing"',
          'Task "Code review automation" finished successfully',
          'Performance optimization task completed',
          'Security audit task finalized'
        ],
        icon: 'CheckCircle',
        color: 'success'
      },
      {
        type: 'risk_detected',
        messages: [
          'Risk detected in "Mobile app deployment" - Investigating',
          'Potential bottleneck identified in data pipeline',
          'Resource constraint detected - Reallocating team members',
          'Timeline risk identified - Adjusting sprint goals'
        ],
        icon: 'AlertTriangle',
        color: 'warning'
      },
      {
        type: 'optimization',
        messages: [
          'Workflow optimization completed - 20% time saved',
          'Resource utilization improved by 12%',
          'Code deployment pipeline optimized',
          'Team productivity metrics improved'
        ],
        icon: 'Zap',
        color: 'accent'
      },
      {
        type: 'collaboration',
        messages: [
          'Inter-team communication established for feature X',
          'Knowledge sharing session scheduled',
          'Cross-functional team sync initiated',
          'Stakeholder alignment meeting arranged'
        ],
        icon: 'Users',
        color: 'secondary'
      }
    ];

    const agents = ['Agent Alpha', 'Agent Beta', 'Agent Gamma', 'Agent Delta', 'Agent Epsilon'];
    const randomType = activityTypes?.[Math.floor(Math.random() * activityTypes?.length)];
    const randomMessage = randomType?.messages?.[Math.floor(Math.random() * randomType?.messages?.length)];
    const randomAgent = agents?.[Math.floor(Math.random() * agents?.length)];

    return {
      id: Date.now(),
      type: randomType?.type,
      message: randomMessage,
      user: randomAgent,
      timestamp: new Date(),
      icon: randomType?.icon,
      color: randomType?.color
    };
  };

  const addNewActivity = () => {
    const newActivity = generateRandomActivity();
    setActivities(prev => [newActivity, ...prev?.slice(0, 9)]);
    if (onNewActivity) {
      onNewActivity(newActivity);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every 3 seconds
        addNewActivity();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Activity Feed</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">Live</span>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
        <AnimatePresence>
          {activities?.map((activity, index) => (
            <motion.div
              key={activity?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className={`w-8 h-8 rounded-full bg-${activity?.color}/10 flex items-center justify-center flex-shrink-0`}>
                <Icon name={activity?.icon} size={16} className={`text-${activity?.color}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground mb-1">{activity?.message}</p>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <span>{activity?.user}</span>
                  <span>•</span>
                  <span>{formatTimeAgo(activity?.timestamp)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ActivityFeed;