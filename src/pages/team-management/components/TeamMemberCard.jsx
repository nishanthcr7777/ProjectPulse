import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TeamMemberCard = ({ member, onTaskAssign, onViewTasks, onEditMember }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [draggedTask, setDraggedTask] = useState(null);

  const getAvailabilityColor = (workload) => {
    if (workload >= 90) return 'bg-error';
    if (workload >= 70) return 'bg-warning';
    return 'bg-success';
  };

  const getAvailabilityText = (workload) => {
    if (workload >= 90) return 'Overloaded';
    if (workload >= 70) return 'Busy';
    return 'Available';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e?.currentTarget?.classList?.add('border-accent', 'bg-accent/5');
  };

  const handleDragLeave = (e) => {
    e?.currentTarget?.classList?.remove('border-accent', 'bg-accent/5');
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.currentTarget?.classList?.remove('border-accent', 'bg-accent/5');
    
    const taskData = e?.dataTransfer?.getData('text/plain');
    if (taskData) {
      const task = JSON.parse(taskData);
      onTaskAssign(task, member?.id);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-card border border-border rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-all duration-300 cursor-pointer"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Header */}
      <div className="flex items-start space-x-4 mb-4">
        <div className="relative">
          <Image
            src={member?.avatar}
            alt={member?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
            member?.isOnline ? 'bg-success' : 'bg-muted'
          }`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{member?.name}</h3>
          <p className="text-sm text-muted-foreground">{member?.role}</p>
          <div className="flex items-center space-x-2 mt-1">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
              member?.workload >= 90 ? 'bg-error/10 text-error' :
              member?.workload >= 70 ? 'bg-warning/10 text-warning': 'bg-success/10 text-success'
            }`}>
              {getAvailabilityText(member?.workload)}
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e?.stopPropagation();
            onEditMember(member);
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Icon name="MoreVertical" size={16} />
        </Button>
      </div>
      {/* Skills */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-1">
          {member?.skills?.slice(0, 3)?.map((skill, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground"
            >
              {skill}
            </span>
          ))}
          {member?.skills?.length > 3 && (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
              +{member?.skills?.length - 3} more
            </span>
          )}
        </div>
      </div>
      {/* Workload Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Workload</span>
          <span className="font-medium">{member?.workload}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${getAvailabilityColor(member?.workload)}`}
            style={{ width: `${member?.workload}%` }}
          />
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-lg font-semibold text-foreground">{member?.activeTasks}</p>
          <p className="text-xs text-muted-foreground">Active Tasks</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">{member?.completedTasks}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">{member?.completionRate}%</p>
          <p className="text-xs text-muted-foreground">Success Rate</p>
        </div>
      </div>
      {/* Expanded Task List */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-border"
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-foreground">Current Tasks</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e?.stopPropagation();
                onViewTasks(member);
              }}
            >
              View All
            </Button>
          </div>
          
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {member?.currentTasks?.map((task) => (
              <div
                key={task?.id}
                className="flex items-center justify-between p-2 bg-muted rounded-md"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{task?.title}</p>
                  <p className="text-xs text-muted-foreground">{task?.priority} Priority</p>
                </div>
                <div className={`w-2 h-2 rounded-full ${
                  task?.status === 'completed' ? 'bg-success' :
                  task?.status === 'in-progress'? 'bg-warning' : 'bg-muted-foreground'
                }`} />
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TeamMemberCard;