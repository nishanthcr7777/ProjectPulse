import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const TaskAssignmentModal = ({ 
  isOpen, 
  onClose, 
  selectedMember, 
  availableTasks, 
  onAssignTask 
}) => {
  const [selectedTask, setSelectedTask] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);

  const taskOptions = availableTasks?.map(task => ({
    value: task?.id,
    label: task?.title,
    description: `${task?.priority} Priority • ${task?.estimatedHours}h`
  }));

  const handleAssign = async () => {
    if (!selectedTask) return;
    
    setIsAssigning(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const task = availableTasks?.find(t => t?.id === selectedTask);
    onAssignTask(task, selectedMember?.id);
    
    setIsAssigning(false);
    setSelectedTask('');
    onClose();
  };

  if (!isOpen || !selectedMember) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-card border border-border rounded-lg shadow-elevation-3 w-full max-w-md"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Assign Task</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Member Info */}
            <div className="flex items-center space-x-3 mb-6 p-3 bg-muted rounded-lg">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary-foreground">
                  {selectedMember?.name?.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">{selectedMember?.name}</p>
                <p className="text-sm text-muted-foreground">
                  {selectedMember?.role} • {selectedMember?.workload}% workload
                </p>
              </div>
            </div>

            {/* Task Selection */}
            <Select
              label="Select Task"
              placeholder="Choose a task to assign"
              options={taskOptions}
              value={selectedTask}
              onChange={setSelectedTask}
              searchable
              required
            />

            {/* Task Preview */}
            {selectedTask && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 p-3 bg-muted/50 rounded-lg"
              >
                {(() => {
                  const task = availableTasks?.find(t => t?.id === selectedTask);
                  return (
                    <div>
                      <h4 className="font-medium text-foreground mb-2">{task?.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{task?.description}</p>
                      <div className="flex items-center space-x-4 text-xs">
                        <span className={`px-2 py-1 rounded-full ${
                          task?.priority === 'High' ? 'bg-error/10 text-error' :
                          task?.priority === 'Medium'? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                        }`}>
                          {task?.priority} Priority
                        </span>
                        <span className="text-muted-foreground">
                          {task?.estimatedHours}h estimated
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
            <Button variant="outline" onClick={onClose} disabled={isAssigning}>
              Cancel
            </Button>
            <Button
              onClick={handleAssign}
              disabled={!selectedTask}
              loading={isAssigning}
              iconName="UserPlus"
              iconPosition="left"
            >
              {isAssigning ? 'Assigning...' : 'Assign Task'}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TaskAssignmentModal;