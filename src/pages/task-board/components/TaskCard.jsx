import React from 'react';
import { useDrag } from 'react-dnd';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TaskCard = ({ task, onTaskClick, onMarkDone, onReassign, teamMembers }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'task',
    item: { id: task?.id, currentStatus: task?.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-500 bg-red-50';
      case 'medium': return 'text-yellow-500 bg-yellow-50';
      case 'low': return 'text-green-500 bg-green-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && task?.status !== 'done';
  };

  return (
    <motion.div
      ref={drag}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className={`group bg-white rounded-lg border border-gray-200 p-4 cursor-pointer shadow-sm hover:shadow-md transition-all duration-200 ${
        isDragging ? 'opacity-50 rotate-3' : ''
      } ${task?.type === 'agent' ? 'border-l-4 border-l-blue-500' : 'border-l-4 border-l-purple-500'}`}
      onClick={() => onTaskClick(task)}
    >
      {/* Task Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 text-sm leading-5 mb-1 line-clamp-2">
            {task?.title}
          </h4>
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task?.priority)}`}>
              {task?.priority}
            </span>
            {task?.type === 'agent' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                <Icon name="Bot" size={12} className="mr-1" />
                AI
              </span>
            )}
          </div>
        </div>
        
        {/* Quick Actions - Hidden by default, shown on hover */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-1 ml-2">
          {task?.status !== 'done' && (
            <Button
              variant="ghost"
              size="icon"
              className="w-6 h-6"
              onClick={(e) => {
                e?.stopPropagation();
                onMarkDone(task?.id);
              }}
            >
              <Icon name="Check" size={12} />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="w-6 h-6"
            onClick={(e) => {
              e?.stopPropagation();
              onReassign(task?.id);
            }}
          >
            <Icon name="UserPlus" size={12} />
          </Button>
        </div>
      </div>
      {/* Task Description */}
      {task?.description && (
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {task?.description}
        </p>
      )}
      {/* Subtasks Progress */}
      {task?.subtasks && task?.subtasks?.length > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Subtasks</span>
            <span>{task?.subtasks?.filter(st => st?.completed)?.length}/{task?.subtasks?.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
              style={{ 
                width: `${(task?.subtasks?.filter(st => st?.completed)?.length / task?.subtasks?.length) * 100}%` 
              }}
            />
          </div>
        </div>
      )}
      {/* Task Footer */}
      <div className="flex items-center justify-between">
        {/* Assignee */}
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200">
            <Image
              src={task?.assignee?.avatar}
              alt={task?.assignee?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs text-gray-600 truncate max-w-20">
            {task?.assignee?.name}
          </span>
        </div>

        {/* Due Date */}
        {task?.dueDate && (
          <div className={`flex items-center space-x-1 text-xs ${
            isOverdue(task?.dueDate) ? 'text-red-500' : 'text-gray-500'
          }`}>
            <Icon name="Calendar" size={12} />
            <span>{formatDate(task?.dueDate)}</span>
            {isOverdue(task?.dueDate) && (
              <Icon name="AlertCircle" size={12} className="text-red-500" />
            )}
          </div>
        )}
      </div>
      {/* Tags */}
      {task?.tags && task?.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3">
          {task?.tags?.slice(0, 3)?.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-700"
            >
              {tag}
            </span>
          ))}
          {task?.tags?.length > 3 && (
            <span className="text-xs text-gray-500">+{task?.tags?.length - 3}</span>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default TaskCard;