import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import NavigationProvider, { useNavigation } from '../../components/ui/NavigationProvider';
import AgentHero from './components/AgentHero';
import ActivityLogs from './components/ActivityLogs';
import PerformanceCharts from './components/PerformanceCharts';
import DecisionTimeline from './components/DecisionTimeline';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const AgentDetailContent = () => {
  const { sidebarExpanded, toggleSidebar } = useNavigation();
  const [newLogTrigger, setNewLogTrigger] = useState(null);

  // Mock agent data
  const agent = {
    id: 'agent-001',
    name: 'CodeOptimizer AI',
    role: 'Senior Development Agent',
    icon: 'Bot',
    status: 'active',
    lastActive: '2 minutes ago',
    description: `Advanced AI agent specialized in code optimization, performance analysis, and automated refactoring. Equipped with deep learning capabilities for pattern recognition in codebases and proactive issue resolution. Continuously monitors system performance and implements optimizations to enhance application efficiency and maintainability.`,
    metrics: {
      tasksCompleted: 247,
      successRate: 94,
      efficiency: 8.7,
      riskMitigation: 12
    }
  };

  const handleNewLog = (log) => {
    setNewLogTrigger(log);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={toggleSidebar} isSidebarCollapsed={!sidebarExpanded} />
      <Sidebar isCollapsed={!sidebarExpanded} onToggle={toggleSidebar} />
      <main className={`transition-all duration-300 ${
        sidebarExpanded ? 'lg:ml-60' : 'lg:ml-16'
      } pt-16`}>
        <motion.div
          className="p-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Breadcrumb Navigation */}
          <motion.div variants={itemVariants}>
            <Breadcrumb />
          </motion.div>

          {/* Agent Hero Section */}
          <motion.div variants={itemVariants}>
            <AgentHero agent={agent} />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Activity Logs */}
            <motion.div variants={itemVariants} className="xl:col-span-1">
              <ActivityLogs agentId={agent?.id} onNewLog={handleNewLog} />
            </motion.div>

            {/* Right Columns - Charts and Timeline */}
            <motion.div variants={itemVariants} className="xl:col-span-2 space-y-6">
              {/* Performance Charts */}
              <PerformanceCharts agentId={agent?.id} onNewLog={newLogTrigger} />
              
              {/* Decision Timeline */}
              <DecisionTimeline agentId={agent?.id} />
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 p-6 bg-card border border-border rounded-lg"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Quick Actions</h3>
                <p className="text-sm text-muted-foreground">
                  Manage agent settings and view related information
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Settings"
                  iconPosition="left"
                  iconSize={14}
                  onClick={() => window.location.href = '/agents-overview'}
                >
                  Agent Settings
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  iconName="CheckSquare"
                  iconPosition="left"
                  iconSize={14}
                  onClick={() => window.location.href = '/task-board'}
                >
                  View Tasks
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Users"
                  iconPosition="left"
                  iconSize={14}
                  onClick={() => window.location.href = '/team-management'}
                >
                  Team Collaboration
                </Button>
                
                <Button
                  variant="default"
                  size="sm"
                  iconName="BarChart3"
                  iconPosition="left"
                  iconSize={14}
                  onClick={() => window.location.href = '/insights-analytics'}
                >
                  View Insights
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Agent Capabilities */}
          <motion.div 
            variants={itemVariants}
            className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              { icon: 'Zap', title: 'Performance Optimization', description: 'Automated code and query optimization' },
              { icon: 'Shield', title: 'Security Analysis', description: 'Vulnerability detection and patching' },
              { icon: 'Brain', title: 'Intelligent Decision Making', description: 'Data-driven autonomous decisions' },
              { icon: 'Users', title: 'Team Collaboration', description: 'Cross-functional coordination' }
            ]?.map((capability, index) => (
              <div
                key={index}
                className="p-4 bg-card border border-border rounded-lg hover:shadow-elevation-2 transition-all duration-200"
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={capability?.icon} size={16} className="text-primary" />
                  </div>
                  <h4 className="text-sm font-medium text-foreground">{capability?.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {capability?.description}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

const AgentDetail = () => {
  return (
    <NavigationProvider>
      <AgentDetailContent />
    </NavigationProvider>
  );
};

export default AgentDetail;