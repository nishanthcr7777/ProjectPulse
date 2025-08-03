import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import useSound from '../../../hooks/useSound';

const TaskModal = ({ task, isOpen, onClose, onSave, teamMembers }) => {
  const [editedTask, setEditedTask] = useState(task);
  const [isEditing, setIsEditing] = useState(false);
  const { playSound } = useSound();

  useEffect(() => {
    if (task) {
      setEditedTask(task);
    }
  }, [task]);

  if (!task) return null;

  const handleSubtaskToggle = (subtaskIndex) => {
    const updatedSubtasks = [...editedTask?.subtasks];
    updatedSubtasks[subtaskIndex].completed = !updatedSubtasks?.[subtaskIndex]?.completed;
    setEditedTask({ ...editedTask, subtasks: updatedSubtasks });
    playSound('click');
  };

  const handleSubtaskReorder = (result) => {
    if (!result?.destination) return;

    const updatedSubtasks = Array.from(editedTask?.subtasks);
    const [reorderedItem] = updatedSubtasks?.splice(result?.source?.index, 1);
    updatedSubtasks?.splice(result?.destination?.index, 0, reorderedItem);

    setEditedTask({ ...editedTask, subtasks: updatedSubtasks });
    playSound('move');
  };

  const handleSave = () => {
    onSave(editedTask);
    setIsEditing(false);
    playSound('success');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-500 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-500 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-500 bg-green-50 border-green-200';
      default: return 'text-gray-500 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'todo': return 'text-gray-700 bg-gray-100';
      case 'inprogress': return 'text-blue-700 bg-blue-100';
      case 'done': return 'text-green-700 bg-green-100';
      default: return 'text-gray-700 bg-gray-100';
    }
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

  const assigneeOptions = teamMembers?.map(member => ({
    value: member?.id,
    label: member?.name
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
                <div className={`p-2 rounded-lg ${task?.type === 'agent' ? 'bg-blue-100' : 'bg-purple-100'}`}>
                  <Icon 
                    name={task?.type === 'agent' ? 'Bot' : 'User'} 
                    size={20} 
                    className={task?.type === 'agent' ? 'text-blue-600' : 'text-purple-600'}
                  />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Task Details</h2>
                  <p className="text-sm text-gray-500">
                    {task?.type === 'agent' ? 'AI Agent Task' : 'User Task'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                  iconName="Edit"
                  iconPosition="left"
                >
                  {isEditing ? 'Cancel' : 'Edit'}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="space-y-6">
                {/* Title and Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    {isEditing ? (
                      <Input
                        label="Task Title"
                        value={editedTask?.title}
                        onChange={(e) => setEditedTask({ ...editedTask, title: e?.target?.value })}
                        className="w-full"
                      />
                    ) : (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                        <h3 className="text-lg font-semibold text-gray-900">{task?.title}</h3>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    {isEditing ? (
                      <Select
                        options={statusOptions}
                        value={editedTask?.status}
                        onChange={(value) => setEditedTask({ ...editedTask, status: value })}
                      />
                    ) : (
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task?.status)}`}>
                        {task?.status === 'todo' ? 'To Do' : task?.status === 'inprogress' ? 'In Progress' : 'Done'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  {isEditing ? (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        value={editedTask?.description}
                        onChange={(e) => setEditedTask({ ...editedTask, description: e?.target?.value })}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <p className="text-gray-600 leading-relaxed">{task?.description}</p>
                    </div>
                  )}
                </div>

                {/* Priority, Assignee, Due Date */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    {isEditing ? (
                      <Select
                        options={priorityOptions}
                        value={editedTask?.priority}
                        onChange={(value) => setEditedTask({ ...editedTask, priority: value })}
                      />
                    ) : (
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(task?.priority)}`}>
                        {task?.priority}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignee</label>
                    {isEditing ? (
                      <Select
                        options={assigneeOptions}
                        value={editedTask?.assignee?.id}
                        onChange={(value) => {
                          const selectedMember = teamMembers?.find(m => m?.id === value);
                          setEditedTask({ ...editedTask, assignee: selectedMember });
                        }}
                      />
                    ) : (
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200">
                          <Image
                            src={task?.assignee?.avatar}
                            alt={task?.assignee?.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="text-sm text-gray-900">{task?.assignee?.name}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                    {isEditing ? (
                      <Input
                        type="date"
                        value={editedTask?.dueDate ? editedTask?.dueDate?.split('T')?.[0] : ''}
                        onChange={(e) => setEditedTask({ ...editedTask, dueDate: e?.target?.value })}
                      />
                    ) : (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Icon name="Calendar" size={16} />
                        <span>
                          {task?.dueDate ? new Date(task.dueDate)?.toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          }) : 'No due date'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Subtasks with Drag & Drop */}
                {task?.subtasks && task?.subtasks?.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="block text-sm font-medium text-gray-700">
                        Subtasks ({task?.subtasks?.filter(st => st?.completed)?.length}/{task?.subtasks?.length})
                      </label>
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ 
                            width: `${(task?.subtasks?.filter(st => st?.completed)?.length / task?.subtasks?.length) * 100}%` 
                          }}
                        />
                      </div>
                    </div>
                    
                    {isEditing ? (
                      <DragDropContext onDragEnd={handleSubtaskReorder}>
                        <Droppable droppableId="subtasks">
                          {(provided) => (
                            <div {...provided?.droppableProps} ref={provided?.innerRef} className="space-y-3">
                              {editedTask?.subtasks?.map((subtask, index) => (
                                <Draggable key={`subtask-${index}`} draggableId={`subtask-${index}`} index={index}>
                                  {(provided, snapshot) => (
                                    <motion.div
                                      ref={provided?.innerRef}
                                      {...provided?.draggableProps}
                                      className={`flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border-2 ${
                                        snapshot?.isDragging ? 'border-blue-300 shadow-lg' : 'border-transparent'
                                      }`}
                                    >
                                      <div {...provided?.dragHandleProps} className="cursor-grab">
                                        <Icon name="GripVertical" size={16} className="text-gray-400" />
                                      </div>
                                      <Checkbox
                                        checked={subtask?.completed}
                                        onChange={() => handleSubtaskToggle(index)}
                                      />
                                      <span className={`flex-1 text-sm ${subtask?.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                        {subtask?.title}
                                      </span>
                                    </motion.div>
                                  )}
                                </Draggable>
                              ))}
                              {provided?.placeholder}
                            </div>
                          )}
                        </Droppable>
                      </DragDropContext>
                    ) : (
                      <div className="space-y-3">
                        {task?.subtasks?.map((subtask, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <Checkbox
                              checked={subtask?.completed}
                              onChange={() => handleSubtaskToggle(index)}
                              disabled={!isEditing}
                            />
                            <span className={`flex-1 text-sm ${subtask?.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                              {subtask?.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Tags */}
                {task?.tags && task?.tags?.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                    <div className="flex flex-wrap gap-2">
                      {task?.tags?.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            {isEditing && (
              <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={handleSave}
                  iconName="Save"
                  iconPosition="left"
                >
                  Save Changes
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TaskModal;