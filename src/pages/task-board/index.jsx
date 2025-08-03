import React, { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TouchBackend } from 'react-dnd-touch-backend';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import NavigationProvider, { useNavigation } from '../../components/ui/NavigationProvider';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import TaskColumn from './components/TaskColumn';
import TaskModal from './components/TaskModal';
import ReassignModal from './components/ReassignModal';
import AddTaskModal from './components/AddTaskModal';
import MobileTaskView from './components/MobileTaskView';

const TaskBoardContent = () => {
  const { sidebarExpanded, toggleSidebar, isMobile } = useNavigation();
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [reassignTaskId, setReassignTaskId] = useState(null);
  const [filterType, setFilterType] = useState('all');

  // Mock data initialization
  useEffect(() => {
    const mockTeamMembers = [
      {
        id: "member-1",
        name: "Sarah Chen",
        role: "Frontend Developer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        workload: 75,
        status: "available"
      },
      {
        id: "member-2",
        name: "Marcus Johnson",
        role: "Backend Developer",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        workload: 60,
        status: "busy"
      },
      {
        id: "member-3",
        name: "Emily Rodriguez",
        role: "UI/UX Designer",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        workload: 45,
        status: "available"
      },
      {
        id: "member-4",
        name: "David Kim",
        role: "DevOps Engineer",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        workload: 80,
        status: "available"
      },
      {
        id: "agent-1",
        name: "AI Agent Alpha",
        role: "Code Reviewer",
        avatar: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=150&h=150&fit=crop&crop=face",
        workload: 90,
        status: "active"
      }
    ];

    const mockTasks = [
      {
        id: "task-1",
        title: "Implement user authentication system",
        description: "Create a secure login and registration system with JWT tokens, password hashing, and email verification functionality.",
        assignee: mockTeamMembers?.[0],
        priority: "high",
        status: "todo",
        dueDate: "2025-01-15T00:00:00Z",
        tags: ["frontend", "security", "authentication"],
        type: "user",
        subtasks: [
          { title: "Design login form UI", completed: true },
          { title: "Implement JWT authentication", completed: false },
          { title: "Add password validation", completed: false },
          { title: "Setup email verification", completed: false }
        ]
      },
      {
        id: "task-2",
        title: "Optimize database queries",
        description: "Review and optimize slow database queries to improve application performance and reduce response times.",
        assignee: mockTeamMembers?.[1],
        priority: "medium",
        status: "inprogress",
        dueDate: "2025-01-20T00:00:00Z",
        tags: ["backend", "performance", "database"],
        type: "user",
        subtasks: [
          { title: "Identify slow queries", completed: true },
          { title: "Add database indexes", completed: true },
          { title: "Optimize JOIN operations", completed: false }
        ]
      },
      {
        id: "task-3",
        title: "Design mobile responsive layout",
        description: "Create responsive design components that work seamlessly across desktop, tablet, and mobile devices.",
        assignee: mockTeamMembers?.[2],
        priority: "medium",
        status: "done",
        dueDate: "2025-01-10T00:00:00Z",
        tags: ["design", "responsive", "mobile"],
        type: "user",
        subtasks: [
          { title: "Create mobile wireframes", completed: true },
          { title: "Design responsive components", completed: true },
          { title: "Test on multiple devices", completed: true }
        ]
      },
      {
        id: "task-4",
        title: "Setup CI/CD pipeline",
        description: "Configure automated testing and deployment pipeline using GitHub Actions for continuous integration and delivery.",
        assignee: mockTeamMembers?.[3],
        priority: "high",
        status: "inprogress",
        dueDate: "2025-01-25T00:00:00Z",
        tags: ["devops", "automation", "deployment"],
        type: "user",
        subtasks: [
          { title: "Setup GitHub Actions", completed: true },
          { title: "Configure test automation", completed: false },
          { title: "Setup production deployment", completed: false }
        ]
      },
      {
        id: "task-5",
        title: "Code review: Authentication module",
        description: "Automated code review and security analysis of the authentication system implementation with recommendations for improvements.",
        assignee: mockTeamMembers?.[4],
        priority: "high",
        status: "todo",
        dueDate: "2025-01-18T00:00:00Z",
        tags: ["code-review", "security", "ai-analysis"],
        type: "agent",
        subtasks: [
          { title: "Security vulnerability scan", completed: false },
          { title: "Code quality analysis", completed: false },
          { title: "Performance optimization review", completed: false }
        ]
      },
      {
        id: "task-6",
        title: "API documentation generation",
        description: "Automatically generate comprehensive API documentation from code comments and endpoint definitions.",
        assignee: mockTeamMembers?.[4],
        priority: "low",
        status: "done",
        dueDate: "2025-01-12T00:00:00Z",
        tags: ["documentation", "api", "automation"],
        type: "agent",
        subtasks: [
          { title: "Parse API endpoints", completed: true },
          { title: "Generate documentation", completed: true },
          { title: "Deploy to documentation site", completed: true }
        ]
      }
    ];

    setTeamMembers(mockTeamMembers);
    setTasks(mockTasks);
  }, []);

  // Detect touch device for drag and drop backend
  const isTouchDevice = () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  };

  const handleTaskMove = (taskId, newStatus) => {
    setTasks(prevTasks => 
      prevTasks?.map(task => 
        task?.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    
    toast?.success(`Task moved to ${newStatus === 'todo' ? 'To Do' : newStatus === 'inprogress' ? 'In Progress' : 'Done'}`, {
      duration: 2000,
      position: 'bottom-right'
    });
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const handleMarkDone = (taskId) => {
    handleTaskMove(taskId, 'done');
  };

  const handleReassign = (taskId) => {
    setReassignTaskId(taskId);
    setIsReassignModalOpen(true);
  };

  const handleReassignConfirm = (newAssigneeId, reason) => {
    const newAssignee = teamMembers?.find(member => member?.id === newAssigneeId);
    
    setTasks(prevTasks =>
      prevTasks?.map(task =>
        task?.id === reassignTaskId
          ? { ...task, assignee: newAssignee }
          : task
      )
    );

    toast?.success(`Task reassigned to ${newAssignee?.name}`, {
      duration: 3000,
      position: 'bottom-right'
    });

    setReassignTaskId(null);
  };

  const handleTaskSave = (updatedTask) => {
    setTasks(prevTasks =>
      prevTasks?.map(task =>
        task?.id === updatedTask?.id ? updatedTask : task
      )
    );
    
    toast?.success('Task updated successfully', {
      duration: 2000,
      position: 'bottom-right'
    });
  };

  const handleAddTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks, newTask]);
    
    toast?.success('Task created successfully', {
      duration: 2000,
      position: 'bottom-right'
    });
  };

  const getFilteredTasks = () => {
    if (filterType === 'all') return tasks;
    return tasks?.filter(task => task?.type === filterType);
  };

  const filteredTasks = getFilteredTasks();
  const todoTasks = filteredTasks?.filter(task => task?.status === 'todo');
  const inProgressTasks = filteredTasks?.filter(task => task?.status === 'inprogress');
  const doneTasks = filteredTasks?.filter(task => task?.status === 'done');

  const taskStats = {
    total: filteredTasks?.length,
    completed: doneTasks?.length,
    inProgress: inProgressTasks?.length,
    pending: todoTasks?.length
  };

  return (
    <DndProvider backend={isTouchDevice() ? TouchBackend : HTML5Backend}>
      <div className="min-h-screen bg-gray-50">
        <Header onSidebarToggle={toggleSidebar} isSidebarCollapsed={!sidebarExpanded} />
        
        <div className="flex">
          <Sidebar isCollapsed={!sidebarExpanded} onToggle={toggleSidebar} />
          
          <main className={`flex-1 transition-all duration-300 ${
            isMobile ? 'ml-0' : sidebarExpanded ? 'ml-60' : 'ml-16'
          } pt-16`}>
            <div className="p-6">
              <Breadcrumb />
              
              {/* Page Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Task Board</h1>
                    <p className="text-gray-600">
                      Manage and track project tasks with drag-and-drop functionality
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                    <Button
                      variant="outline"
                      iconName="Plus"
                      iconPosition="left"
                      onClick={() => setIsAddTaskModalOpen(true)}
                    >
                      Add Task
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
              >
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Icon name="ListTodo" size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Tasks</p>
                      <p className="text-2xl font-bold text-gray-900">{taskStats?.total}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <Icon name="Clock" size={20} className="text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">In Progress</p>
                      <p className="text-2xl font-bold text-gray-900">{taskStats?.inProgress}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Icon name="CheckCircle" size={20} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Completed</p>
                      <p className="text-2xl font-bold text-gray-900">{taskStats?.completed}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Icon name="Circle" size={20} className="text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Pending</p>
                      <p className="text-2xl font-bold text-gray-900">{taskStats?.pending}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Filter Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-6"
              >
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
                  <button
                    onClick={() => setFilterType('all')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filterType === 'all' ?'bg-white text-gray-900 shadow-sm' :'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    All Tasks ({tasks?.length})
                  </button>
                  <button
                    onClick={() => setFilterType('user')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filterType === 'user' ?'bg-white text-gray-900 shadow-sm' :'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    User Tasks ({tasks?.filter(t => t?.type === 'user')?.length})
                  </button>
                  <button
                    onClick={() => setFilterType('agent')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filterType === 'agent' ?'bg-white text-gray-900 shadow-sm' :'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Agent Tasks ({tasks?.filter(t => t?.type === 'agent')?.length})
                  </button>
                </div>
              </motion.div>

              {/* Task Board */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {/* Desktop View */}
                <div className="hidden lg:flex space-x-6 overflow-x-auto pb-4">
                  <TaskColumn
                    title="To Do"
                    status="todo"
                    tasks={todoTasks}
                    onTaskMove={handleTaskMove}
                    onTaskClick={handleTaskClick}
                    onMarkDone={handleMarkDone}
                    onReassign={handleReassign}
                    teamMembers={teamMembers}
                  />
                  
                  <TaskColumn
                    title="In Progress"
                    status="inprogress"
                    tasks={inProgressTasks}
                    onTaskMove={handleTaskMove}
                    onTaskClick={handleTaskClick}
                    onMarkDone={handleMarkDone}
                    onReassign={handleReassign}
                    teamMembers={teamMembers}
                  />
                  
                  <TaskColumn
                    title="Done"
                    status="done"
                    tasks={doneTasks}
                    onTaskMove={handleTaskMove}
                    onTaskClick={handleTaskClick}
                    onMarkDone={handleMarkDone}
                    onReassign={handleReassign}
                    teamMembers={teamMembers}
                  />
                </div>

                {/* Mobile View */}
                <MobileTaskView
                  tasks={filteredTasks}
                  onTaskMove={handleTaskMove}
                  onTaskClick={handleTaskClick}
                  onMarkDone={handleMarkDone}
                  onReassign={handleReassign}
                  teamMembers={teamMembers}
                />
              </motion.div>
            </div>
          </main>
        </div>

        {/* Modals */}
        <TaskModal
          task={selectedTask}
          isOpen={isTaskModalOpen}
          onClose={() => {
            setIsTaskModalOpen(false);
            setSelectedTask(null);
          }}
          onSave={handleTaskSave}
          teamMembers={teamMembers}
        />

        <ReassignModal
          isOpen={isReassignModalOpen}
          onClose={() => {
            setIsReassignModalOpen(false);
            setReassignTaskId(null);
          }}
          onReassign={handleReassignConfirm}
          teamMembers={teamMembers}
          currentAssignee={tasks?.find(t => t?.id === reassignTaskId)?.assignee}
        />

        <AddTaskModal
          isOpen={isAddTaskModalOpen}
          onClose={() => setIsAddTaskModalOpen(false)}
          onAddTask={handleAddTask}
          teamMembers={teamMembers}
        />
      </div>
    </DndProvider>
  );
};

const TaskBoard = () => {
  return (
    <NavigationProvider>
      <TaskBoardContent />
    </NavigationProvider>
  );
};

export default TaskBoard;