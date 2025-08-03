import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from './AppIcon';

const MiniGanttChart = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: 'Frontend Development',
      start: new Date('2025-08-02'),
      duration: 8,
      progress: 65,
      color: 'bg-blue-500',
      assignee: 'Sarah Chen'
    },
    {
      id: 2,
      name: 'Backend API',
      start: new Date('2025-08-01'),
      duration: 10,
      progress: 80,
      color: 'bg-green-500',
      assignee: 'Marcus Rodriguez'
    },
    {
      id: 3,
      name: 'UI/UX Design',
      start: new Date('2025-07-30'),
      duration: 6,
      progress: 90,
      color: 'bg-purple-500',
      assignee: 'Emily Watson'
    },
    {
      id: 4,
      name: 'Testing & QA',
      start: new Date('2025-08-05'),
      duration: 5,
      progress: 30,
      color: 'bg-orange-500',
      assignee: 'Lisa Thompson'
    },
    {
      id: 5,
      name: 'DevOps Setup',
      start: new Date('2025-08-03'),
      duration: 7,
      progress: 45,
      color: 'bg-red-500',
      assignee: 'Alex Johnson'
    }
  ]);

  // Generate date range for timeline
  const startDate = new Date('2025-07-30');
  const endDate = new Date('2025-08-15');
  const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
  const dateRange = Array.from({ length: totalDays }, (_, i) => {
    const date = new Date(startDate);
    date?.setDate(date?.getDate() + i);
    return date;
  });

  // Calculate task position and width
  const getTaskPosition = (task) => {
    const taskStart = new Date(task?.start);
    const daysDiff = Math.ceil((taskStart - startDate) / (1000 * 60 * 60 * 24));
    const startPercent = (daysDiff / totalDays) * 100;
    const widthPercent = (task?.duration / totalDays) * 100;
    
    return {
      left: `${startPercent}%`,
      width: `${widthPercent}%`
    };
  };

  // Update progress randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setTasks(prev => prev?.map(task => ({
        ...task,
        progress: Math.min(100, task?.progress + Math.random() * 2)
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <Icon name="Calendar" size={24} className="text-indigo-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Timeline View</h3>
            <p className="text-sm text-gray-500">Project schedule overview</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Icon name="Clock" size={16} />
          <span>{totalDays} days</span>
        </div>
      </div>
      {/* Timeline Header */}
      <div className="mb-4">
        <div className="grid grid-cols-7 gap-1 text-xs text-gray-500 mb-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']?.map(day => (
            <div key={day} className="text-center font-medium">{day}</div>
          ))}
        </div>
        
        <div className="relative h-8 bg-gray-50 rounded-lg mb-4">
          <div className="absolute inset-0 flex">
            {dateRange?.map((date, index) => (
              <div
                key={index}
                className={`flex-1 border-r border-gray-200 text-xs text-center py-2 ${
                  date?.toDateString() === new Date()?.toDateString() 
                    ? 'bg-blue-100 text-blue-700 font-medium' :'text-gray-600'
                }`}
              >
                {date?.getDate()}
              </div>
            ))}
          </div>
          
          {/* Current day indicator */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-blue-500 z-10"
            style={{ 
              left: `${(Math.ceil((new Date() - startDate) / (1000 * 60 * 60 * 24)) / totalDays) * 100}%` 
            }}
          />
        </div>
      </div>
      {/* Task Bars */}
      <div className="space-y-3">
        {tasks?.map((task, index) => {
          const position = getTaskPosition(task);
          
          return (
            <motion.div
              key={task?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex items-center mb-1">
                <div className="w-32 text-sm font-medium text-gray-700 truncate">
                  {task?.name}
                </div>
                <div className="flex-1 ml-4 relative h-6 bg-gray-100 rounded-full">
                  {/* Task bar background */}
                  <div
                    className={`absolute top-0 bottom-0 ${task?.color} rounded-full opacity-20`}
                    style={position}
                  />
                  
                  {/* Task progress bar */}
                  <div
                    className={`absolute top-0 bottom-0 ${task?.color} rounded-full flex items-center justify-center`}
                    style={{
                      left: position?.left,
                      width: `${(parseFloat(position?.width?.replace('%', '')) * task?.progress / 100)}%`
                    }}
                  >
                    {task?.progress > 20 && (
                      <span className="text-xs text-white font-medium">
                        {Math.round(task?.progress)}%
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="w-24 text-xs text-gray-500 text-right ml-2">
                  {task?.assignee}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span>In Progress</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <span>Planned</span>
          </div>
          <div className="w-0.5 h-4 bg-blue-500"></div>
          <span>Today</span>
        </div>
        
        <div className="text-xs text-gray-500">
          {Math.round(tasks?.reduce((sum, task) => sum + task?.progress, 0) / tasks?.length)}% overall progress
        </div>
      </div>
    </motion.div>
  );
};

export default MiniGanttChart;