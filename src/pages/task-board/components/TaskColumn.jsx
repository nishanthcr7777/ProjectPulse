import React from 'react';
import { useDrop } from 'react-dnd';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import TaskCard from './TaskCard';

const TaskColumn = ({ 
  title, 
  status, 
  tasks, 
  onTaskMove, 
  onTaskClick, 
  onMarkDone, 
  onReassign, 
  teamMembers,
  color = 'blue'
}) => {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'task',
    drop: (item) => {
      if (item?.currentStatus !== status) {
        onTaskMove(item?.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor?.isOver(),
      canDrop: monitor?.canDrop(),
    }),
  }), [status, onTaskMove]);

  const getColumnIcon = () => {
    switch (status) {
      case 'todo': return 'Circle';
      case 'inprogress': return 'Clock';
      case 'done': return 'CheckCircle';
      default: return 'Circle';
    }
  };

  const getColumnColor = () => {
    switch (status) {
      case 'todo': return 'bg-gray-50 border-gray-200';
      case 'inprogress': return 'bg-blue-50 border-blue-200';
      case 'done': return 'bg-green-50 border-green-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getHeaderColor = () => {
    switch (status) {
      case 'todo': return 'text-gray-700 bg-gray-100';
      case 'inprogress': return 'text-blue-700 bg-blue-100';
      case 'done': return 'text-green-700 bg-green-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  const getDropZoneColor = () => {
    if (!canDrop) return '';
    return isOver ? 'border-blue-400 bg-blue-50' : 'border-blue-300 bg-blue-25';
  };

  return (
    <div className="flex-1 min-w-80">
      {/* Column Header */}
      <div className={`rounded-t-lg p-4 border-b ${getHeaderColor()}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name={getColumnIcon()} size={18} />
            <h3 className="font-semibold text-sm">{title}</h3>
          </div>
          <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-medium bg-white rounded-full shadow-sm">
            {tasks?.length}
          </span>
        </div>
      </div>
      {/* Column Content */}
      <motion.div
        ref={drop}
        className={`min-h-96 p-4 border-l border-r border-b rounded-b-lg transition-all duration-200 ${getColumnColor()} ${getDropZoneColor()}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {/* Drop Zone Indicator */}
        {isOver && canDrop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border-2 border-dashed border-blue-400 rounded-lg p-4 mb-4 bg-blue-50"
          >
            <div className="flex items-center justify-center text-blue-600">
              <Icon name="Plus" size={20} className="mr-2" />
              <span className="text-sm font-medium">Drop task here</span>
            </div>
          </motion.div>
        )}

        {/* Tasks */}
        <div className="space-y-3">
          {tasks?.length === 0 && !isOver ? (
            <div className="text-center py-8">
              <Icon name="Package" size={32} className="mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">No tasks yet</p>
            </div>
          ) : (
            tasks?.map((task, index) => (
              <motion.div
                key={task?.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <TaskCard
                  task={task}
                  onTaskClick={onTaskClick}
                  onMarkDone={onMarkDone}
                  onReassign={onReassign}
                  teamMembers={teamMembers}
                />
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default TaskColumn;