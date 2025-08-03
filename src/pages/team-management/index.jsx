import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import NavigationProvider, { useNavigation } from '../../components/ui/NavigationProvider';
import TeamMemberCard from './components/TeamMemberCard';
import AddTeamMemberModal from './components/AddTeamMemberModal';
import TeamFilters from './components/TeamFilters';
import TaskAssignmentModal from './components/TaskAssignmentModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TeamManagementContent = () => {
  const { sidebarExpanded, toggleSidebar } = useNavigation();
  const [teamMembers, setTeamMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [availableTasks, setAvailableTasks] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    availability: 'all',
    department: 'all',
    skill: 'all',
    sort: 'name'
  });

  useEffect(() => {
    const mockMembers = [
      {
        id: 1,
        name: "Sarah Chen",
        email: "sarah.chen@projectpulse.ai",
        role: "Senior Frontend Developer",
        department: "engineering",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        skills: ["React", "TypeScript", "UI Design", "Testing"],
        workload: 75,
        activeTasks: 4,
        completedTasks: 28,
        completionRate: 94,
        isOnline: true,
        currentTasks: [
          { id: 101, title: "User Dashboard Redesign", priority: "High", status: "in-progress" },
          { id: 102, title: "Component Library Update", priority: "Medium", status: "in-progress" },
          { id: 103, title: "Mobile Responsive Fixes", priority: "Low", status: "todo" }
        ]
      },
      {
        id: 2,
        name: "Marcus Rodriguez",
        email: "marcus.rodriguez@projectpulse.ai",
        role: "Backend Developer",
        department: "engineering",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        skills: ["Node.js", "Python", "MongoDB", "AWS"],
        workload: 92,
        activeTasks: 6,
        completedTasks: 31,
        completionRate: 89,
        isOnline: true,
        currentTasks: [
          { id: 201, title: "API Performance Optimization", priority: "High", status: "in-progress" },
          { id: 202, title: "Database Migration", priority: "High", status: "in-progress" },
          { id: 203, title: "Authentication Service", priority: "Medium", status: "todo" }
        ]
      },
      {
        id: 3,
        name: "Emily Watson",
        email: "emily.watson@projectpulse.ai",
        role: "UX Designer",
        department: "design",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        skills: ["UX Research", "Figma", "Prototyping", "User Testing"],
        workload: 45,
        activeTasks: 2,
        completedTasks: 19,
        completionRate: 96,
        isOnline: false,
        currentTasks: [
          { id: 301, title: "User Journey Mapping", priority: "Medium", status: "in-progress" },
          { id: 302, title: "Usability Testing Plan", priority: "Low", status: "todo" }
        ]
      },
      {
        id: 4,
        name: "David Kim",
        email: "david.kim@projectpulse.ai",
        role: "Product Manager",
        department: "product",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        skills: ["Product Strategy", "Agile", "Data Analysis", "Roadmapping"],
        workload: 68,
        activeTasks: 5,
        completedTasks: 42,
        completionRate: 91,
        isOnline: true,
        currentTasks: [
          { id: 401, title: "Q4 Roadmap Planning", priority: "High", status: "in-progress" },
          { id: 402, title: "Feature Requirements", priority: "Medium", status: "todo" }
        ]
      },
      {
        id: 5,
        name: "Lisa Thompson",
        email: "lisa.thompson@projectpulse.ai",
        role: "QA Engineer",
        department: "engineering",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
        skills: ["Testing", "Automation", "Selenium", "Quality Assurance"],
        workload: 55,
        activeTasks: 3,
        completedTasks: 24,
        completionRate: 98,
        isOnline: true,
        currentTasks: [
          { id: 501, title: "Automated Test Suite", priority: "Medium", status: "in-progress" },
          { id: 502, title: "Bug Verification", priority: "High", status: "todo" }
        ]
      },
      {
        id: 6,
        name: "Alex Johnson",
        email: "alex.johnson@projectpulse.ai",
        role: "DevOps Engineer",
        department: "engineering",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
        skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
        workload: 82,
        activeTasks: 4,
        completedTasks: 18,
        completionRate: 87,
        isOnline: false,
        currentTasks: [
          { id: 601, title: "Infrastructure Scaling", priority: "High", status: "in-progress" },
          { id: 602, title: "Monitoring Setup", priority: "Medium", status: "todo" }
        ]
      }
    ];

    setTeamMembers(mockMembers);
    setFilteredMembers(mockMembers);

    // Mock available tasks for assignment
    const mockTasks = [
      {
        id: 'task-1',
        title: "Mobile App Prototype",
        description: "Create interactive prototype for mobile application",
        priority: "High",
        estimatedHours: 16,
        skills: ["UI Design", "Prototyping"]
      },
      {
        id: 'task-2',
        title: "API Documentation",
        description: "Update and maintain API documentation",
        priority: "Medium",
        estimatedHours: 8,
        skills: ["Technical Writing", "API"]
      },
      {
        id: 'task-3',
        title: "Performance Testing",
        description: "Conduct comprehensive performance testing",
        priority: "High",
        estimatedHours: 12,
        skills: ["Testing", "Performance"]
      },
      {
        id: 'task-4',
        title: "Code Review Process",
        description: "Establish code review guidelines and process",
        priority: "Low",
        estimatedHours: 6,
        skills: ["Code Review", "Process"]
      }
    ];

    setAvailableTasks(mockTasks);
  }, []);

  useEffect(() => {
    let filtered = [...teamMembers];

    // Search filter
    if (filters?.search) {
      filtered = filtered?.filter(member =>
        member?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        member?.role?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        member?.skills?.some(skill => skill?.toLowerCase()?.includes(filters?.search?.toLowerCase()))
      );
    }

    // Availability filter
    if (filters?.availability !== 'all') {
      filtered = filtered?.filter(member => {
        if (filters?.availability === 'available') return member?.workload < 70;
        if (filters?.availability === 'busy') return member?.workload >= 70 && member?.workload < 90;
        if (filters?.availability === 'overloaded') return member?.workload >= 90;
        return true;
      });
    }

    // Department filter
    if (filters?.department !== 'all') {
      filtered = filtered?.filter(member => member?.department === filters?.department);
    }

    // Sort
    filtered?.sort((a, b) => {
      switch (filters?.sort) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'workload-asc':
          return a?.workload - b?.workload;
        case 'workload-desc':
          return b?.workload - a?.workload;
        case 'completion-desc':
          return b?.completionRate - a?.completionRate;
        case 'tasks-desc':
          return b?.activeTasks - a?.activeTasks;
        default:
          return 0;
      }
    });

    setFilteredMembers(filtered);
  }, [teamMembers, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      availability: 'all',
      department: 'all',
      skill: 'all',
      sort: 'name'
    });
  };

  const handleAddMember = (newMember) => {
    setTeamMembers(prev => [...prev, newMember]);
  };

  const handleTaskAssign = (task, memberId) => {
    setTeamMembers(prev => prev?.map(member => {
      if (member?.id === memberId) {
        const newTask = {
          id: task?.id,
          title: task?.title,
          priority: task?.priority,
          status: 'todo'
        };
        
        return {
          ...member,
          currentTasks: [...member?.currentTasks, newTask],
          activeTasks: member?.activeTasks + 1,
          workload: Math.min(100, member?.workload + (task?.estimatedHours * 2))
        };
      }
      return member;
    }));

    // Remove task from available tasks
    setAvailableTasks(prev => prev?.filter(t => t?.id !== task?.id));
  };

  const handleViewTasks = (member) => {
    setSelectedMember(member);
    setShowTaskModal(true);
  };

  const handleEditMember = (member) => {
    // Implementation for editing member
    console.log('Edit member:', member);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.search) count++;
    if (filters?.availability !== 'all') count++;
    if (filters?.department !== 'all') count++;
    if (filters?.skill !== 'all') count++;
    return count;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={toggleSidebar} />
      <Sidebar isCollapsed={!sidebarExpanded} onToggle={toggleSidebar} />
      <main className={`transition-all duration-300 ${
        sidebarExpanded ? 'lg:ml-60' : 'lg:ml-16'
      } pt-16`}>
        <div className="p-6">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between"
            >
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Team Management</h1>
                <p className="text-muted-foreground">
                  Manage your team members, track workloads, and assign tasks efficiently
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                >
                  Export
                </Button>
                <Button
                  onClick={() => setShowAddModal(true)}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Add Member
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Filters */}
          <TeamFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            onAddMember={() => setShowAddModal(true)}
            totalMembers={teamMembers?.length}
            activeFilters={getActiveFiltersCount()}
          />

          {/* Full Width Team Members Grid (remove sidebar) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredMembers?.map((member, index) => (
              <motion.div
                key={member?.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <TeamMemberCard
                  member={member}
                  onTaskAssign={handleTaskAssign}
                  onViewTasks={handleViewTasks}
                  onEditMember={handleEditMember}
                />
              </motion.div>
            ))}
          </div>

          {filteredMembers?.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No team members found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your filters or add new team members
              </p>
              <Button
                onClick={() => setShowAddModal(true)}
                iconName="Plus"
                iconPosition="left"
              >
                Add First Member
              </Button>
            </motion.div>
          )}

          {/* Team Statistics - Enhanced Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-lg p-6 mt-8"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">Team Statistics</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{teamMembers?.length}</div>
                <div className="text-sm text-muted-foreground">Total Members</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-success">{teamMembers?.filter(m => m?.workload < 70)?.length}</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">{teamMembers?.filter(m => m?.workload >= 70 && m?.workload < 90)?.length}</div>
                <div className="text-sm text-muted-foreground">Busy</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-error">{teamMembers?.filter(m => m?.workload >= 90)?.length}</div>
                <div className="text-sm text-muted-foreground">Overloaded</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">
                  {Math.round(teamMembers?.reduce((sum, m) => sum + m?.completionRate, 0) / teamMembers?.length)}%
                </div>
                <div className="text-sm text-muted-foreground">Avg. Completion</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{teamMembers?.filter(m => m?.isOnline)?.length}</div>
                <div className="text-sm text-muted-foreground">Online Now</div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      {/* Modals */}
      <AddTeamMemberModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddMember={handleAddMember}
      />
      <TaskAssignmentModal
        isOpen={showTaskModal}
        onClose={() => setShowTaskModal(false)}
        selectedMember={selectedMember}
        availableTasks={availableTasks}
        onAssignTask={handleTaskAssign}
      />
    </div>
  );
};

const TeamManagement = () => {
  return (
    <NavigationProvider>
      <TeamManagementContent />
    </NavigationProvider>
  );
};

export default TeamManagement;