import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import TaskCard from './TaskCard';

const MobileTaskView = ({ 
  tasks, 
  onTaskMove, 
  onTaskClick, 
  onMarkDone, 
  onReassign, 
  teamMembers 
}) => {
  const [expandedColumn, setExpandedColumn] = useState('todo');

  const columns = [
    { id: 'todo', title: 'To Do', icon: 'Circle', color: 'gray' },
    { id: 'inprogress', title: 'In Progress', icon: 'Clock', color: 'blue' },
    { id: 'done', title: 'Done', icon: 'CheckCircle', color: 'green' }
  ];

  const getColumnTasks = (status) => {
    return tasks?.filter(task => task?.status === status);
  };

  const getColumnColor = (color, isExpanded) => {
    const colors = {
      gray: isExpanded ? 'bg-gray-100 border-gray-300' : 'bg-gray-50 border-gray-200',
      blue: isExpanded ? 'bg-blue-100 border-blue-300' : 'bg-blue-50 border-blue-200',
      green: isExpanded ? 'bg-green-100 border-green-300' : 'bg-green-50 border-green-200'
    };
    return colors?.[color] || colors?.gray;
  };

  const getHeaderColor = (color) => {
    const colors = {
      gray: 'text-gray-700',
      blue: 'text-blue-700',
      green: 'text-green-700'
    };
    return colors?.[color] || colors?.gray;
  };

  return (
    <div className="lg:hidden space-y-4">
      {columns?.map((column) => {
        const columnTasks = getColumnTasks(column?.id);
        const isExpanded = expandedColumn === column?.id;

        return (
          <motion.div
            key={column?.id}
            className={`border rounded-lg overflow-hidden transition-all duration-300 ${getColumnColor(column?.color, isExpanded)}`}
            layout
          >
            {/* Column Header */}
            <button
              onClick={() => setExpandedColumn(isExpanded ? null : column?.id)}
              className={`w-full p-4 flex items-center justify-between ${getHeaderColor(column?.color)}`}
            >
              <div className="flex items-center space-x-3">
                <Icon name={column?.icon} size={20} />
                <h3 className="font-semibold text-lg">{column?.title}</h3>
                <span className="inline-flex items-center justify-center w-6 h-6 text-sm font-medium bg-white rounded-full shadow-sm">
                  {columnTasks?.length}
                </span>
              </div>
              
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <Icon name="ChevronDown" size={20} />
              </motion.div>
            </button>
            {/* Column Content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 space-y-3 bg-white border-t">
                    {columnTasks?.length === 0 ? (
                      <div className="text-center py-8">
                        <Icon name="Package" size={32} className="mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">No tasks yet</p>
                      </div>
                    ) : (
                      columnTasks?.map((task, index) => (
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
                          
                          {/* Mobile Move Actions */}
                          <div className="flex justify-center space-x-2 mt-2">
                            {column?.id !== 'todo' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onTaskMove(task?.id, 'todo')}
                                iconName="ArrowLeft"
                                iconPosition="left"
                              >
                                To Do
                              </Button>
                            )}
                            {column?.id !== 'inprogress' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onTaskMove(task?.id, 'inprogress')}
                                iconName="Clock"
                                iconPosition="left"
                              >
                                In Progress
                              </Button>
                            )}
                            {column?.id !== 'done' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onTaskMove(task?.id, 'done')}
                                iconName="Check"
                                iconPosition="left"
                              >
                                Done
                              </Button>
                            )}
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};

export default MobileTaskView;