import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AddTaskModal = ({ isOpen, onClose, onAddTask, teamMembers }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignee: '',
    priority: 'medium',
    status: 'todo',
    dueDate: '',
    tags: '',
    type: 'user'
  });
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtask, setNewSubtask] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const addSubtask = () => {
    if (newSubtask?.trim()) {
      setSubtasks(prev => [...prev, { title: newSubtask?.trim(), completed: false }]);
      setNewSubtask('');
    }
  };

  const removeSubtask = (index) => {
    setSubtasks(prev => prev?.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.title?.trim()) {
      newErrors.title = 'Task title is required';
    }
    
    if (!formData?.description?.trim()) {
      newErrors.description = 'Task description is required';
    }
    
    if (!formData?.assignee) {
      newErrors.assignee = 'Please select an assignee';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const selectedAssignee = teamMembers?.find(m => m?.id === formData?.assignee);
    
    const newTask = {
      id: `task-${Date.now()}`,
      title: formData?.title,
      description: formData?.description,
      assignee: selectedAssignee,
      priority: formData?.priority,
      status: formData?.status,
      dueDate: formData?.dueDate || null,
      tags: formData?.tags ? formData?.tags?.split(',')?.map(tag => tag?.trim()) : [],
      subtasks: subtasks,
      type: formData?.type,
      createdAt: new Date()?.toISOString()
    };

    onAddTask(newTask);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      assignee: '',
      priority: 'medium',
      status: 'todo',
      dueDate: '',
      tags: '',
      type: 'user'
    });
    setSubtasks([]);
    setErrors({});
    setIsSubmitting(false);
    onClose();
  };

  const priorityOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' }
  ];

  const statusOptions = [
    { value: 'todo', label: 'To Do' },
    { value: 'inprogress', label: 'In Progress' },
    { value: 'done', label: 'Done' }
  ];

  const typeOptions = [
    { value: 'user', label: 'User Task' },
    { value: 'agent', label: 'Agent Task' }
  ];

  const assigneeOptions = teamMembers?.map(member => ({
    value: member?.id,
    label: member?.name,
    description: `${member?.role} • ${member?.workload}% workload`
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-green-100">
                  <Icon name="Plus" size={20} className="text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Add New Task</h2>
                  <p className="text-sm text-gray-500">Create a new task for your project</p>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="space-y-6">
                {/* Title and Type */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <Input
                      label="Task Title"
                      placeholder="Enter task title"
                      value={formData?.title}
                      onChange={(e) => handleInputChange('title', e?.target?.value)}
                      error={errors?.title}
                      required
                    />
                  </div>
                  <div>
                    <Select
                      label="Task Type"
                      options={typeOptions}
                      value={formData?.type}
                      onChange={(value) => handleInputChange('type', value)}
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    placeholder="Describe the task in detail"
                    value={formData?.description}
                    onChange={(e) => handleInputChange('description', e?.target?.value)}
                    rows={4}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors?.description ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  {errors?.description && (
                    <p className="mt-1 text-sm text-red-600">{errors?.description}</p>
                  )}
                </div>

                {/* Priority, Status, Assignee */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Select
                      label="Priority"
                      options={priorityOptions}
                      value={formData?.priority}
                      onChange={(value) => handleInputChange('priority', value)}
                    />
                  </div>
                  <div>
                    <Select
                      label="Status"
                      options={statusOptions}
                      value={formData?.status}
                      onChange={(value) => handleInputChange('status', value)}
                    />
                  </div>
                  <div>
                    <Select
                      label="Assignee"
                      placeholder="Select assignee"
                      options={assigneeOptions}
                      value={formData?.assignee}
                      onChange={(value) => handleInputChange('assignee', value)}
                      error={errors?.assignee}
                      searchable
                      required
                    />
                  </div>
                </div>

                {/* Due Date and Tags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      label="Due Date"
                      type="date"
                      value={formData?.dueDate}
                      onChange={(e) => handleInputChange('dueDate', e?.target?.value)}
                    />
                  </div>
                  <div>
                    <Input
                      label="Tags"
                      placeholder="Enter tags separated by commas"
                      value={formData?.tags}
                      onChange={(e) => handleInputChange('tags', e?.target?.value)}
                      description="e.g., frontend, urgent, bug-fix"
                    />
                  </div>
                </div>

                {/* Subtasks */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Subtasks</label>
                  
                  {/* Add Subtask */}
                  <div className="flex space-x-2 mb-4">
                    <Input
                      placeholder="Add a subtask"
                      value={newSubtask}
                      onChange={(e) => setNewSubtask(e?.target?.value)}
                      onKeyPress={(e) => e?.key === 'Enter' && addSubtask()}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      onClick={addSubtask}
                      disabled={!newSubtask?.trim()}
                      iconName="Plus"
                    >
                      Add
                    </Button>
                  </div>

                  {/* Subtasks List */}
                  {subtasks?.length > 0 && (
                    <div className="space-y-2">
                      {subtasks?.map((subtask, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <span className="text-sm text-gray-900">{subtask?.title}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeSubtask(index)}
                            className="w-6 h-6 text-red-500 hover:text-red-700"
                          >
                            <Icon name="X" size={14} />
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleSubmit}
                loading={isSubmitting}
                iconName="Plus"
                iconPosition="left"
              >
                {isSubmitting ? 'Creating...' : 'Create Task'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddTaskModal;