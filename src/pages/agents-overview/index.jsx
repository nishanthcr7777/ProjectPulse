import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import NavigationProvider, { useNavigation } from '../../components/ui/NavigationProvider';
import AgentCard from './components/AgentCard';
import AgentMetrics from './components/AgentMetrics';
import ActionFeedback from './components/ActionFeedback';

const AgentsOverviewContent = () => {
  const navigate = useNavigate();
  const { sidebarExpanded, toggleSidebar } = useNavigation();
  const [actionFeedback, setActionFeedback] = useState(null);

  // Enhanced agent data with more capabilities
  const [agents, setAgents] = useState([
    {
      id: 1,
      name: "TaskMaster AI",
      role: "Autonomous task prioritization and deadline management with intelligent workload distribution across team members",
      status: "active",
      currentTasks: 12,
      efficiency: 94,
      icon: "CheckSquare",
      color: "bg-accent",
      performanceData: [65, 78, 82, 88, 92, 89, 94, 96],
      lastActivity: "Reassigned 3 high-priority tasks to available team members 2 minutes ago",
      mood: "active",
      isPaused: false
    },
    {
      id: 2,
      name: "RiskGuard AI",
      role: "Proactive risk assessment and mitigation strategies with predictive analysis for project bottlenecks",
      status: "processing",
      currentTasks: 8,
      efficiency: 87,
      icon: "Shield",
      color: "bg-warning",
      performanceData: [72, 75, 81, 79, 85, 87, 84, 87],
      lastActivity: "Identified potential delay in backend development, suggested resource reallocation 5 minutes ago",
      mood: "active",
      isPaused: false
    },
    {
      id: 3,
      name: "CodeReview AI",
      role: "Automated code quality analysis and technical debt management with continuous integration oversight",
      status: "active",
      currentTasks: 15,
      efficiency: 91,
      icon: "Code",
      color: "bg-success",
      performanceData: [68, 74, 79, 85, 88, 91, 89, 91],
      lastActivity: "Completed security audit for authentication module, flagged 2 minor issues 1 minute ago",
      mood: "active",
      isPaused: false
    },
    {
      id: 4,
      name: "TeamSync AI",
      role: "Team coordination and communication optimization with meeting scheduling and conflict resolution",
      status: "idle",
      currentTasks: 5,
      efficiency: 89,
      icon: "Users",
      color: "bg-primary",
      performanceData: [71, 76, 82, 85, 89, 87, 89, 89],
      lastActivity: "Scheduled sprint planning meeting for tomorrow 9 AM, sent calendar invites 10 minutes ago",
      mood: "active",
      isPaused: false
    },
    {
      id: 5,
      name: "DataFlow AI",
      role: "Database optimization and API performance monitoring with automated scaling recommendations",
      status: "active",
      currentTasks: 9,
      efficiency: 93,
      icon: "Database",
      color: "bg-secondary",
      performanceData: [69, 73, 78, 84, 89, 91, 93, 93],
      lastActivity: "Optimized database queries, improved response time by 23% across all endpoints 3 minutes ago",
      mood: "active",
      isPaused: false
    },
    {
      id: 6,
      name: "QualityCheck AI",
      role: "Automated testing and quality assurance with bug detection and performance regression analysis",
      status: "processing",
      currentTasks: 11,
      efficiency: 88,
      icon: "Bug",
      color: "bg-error",
      performanceData: [66, 71, 75, 80, 84, 86, 88, 88],
      lastActivity: "Running comprehensive test suite on latest build, 78% complete 4 minutes ago",
      mood: "active",
      isPaused: false
    }
  ]);

  // Enhanced metrics data
  const [metrics, setMetrics] = useState({
    totalActions: 247,
    averageEfficiency: 90,
    activeAgents: 4,
    systemStatus: "Optimal",
    totalInteractions: 1420,
    learningProgress: 87
  });

  // Handle agent card click
  const handleCardClick = (agentId) => {
    navigate('/agent-detail', { state: { agentId } });
  };

  // Enhanced trigger action with more realistic responses
  const handleTriggerAction = (agentId) => {
    const agent = agents?.find(a => a?.id === agentId);
    const actions = [
      "Optimized task allocation algorithm",
      "Identified critical path bottleneck",
      "Automated code review process",
      "Resolved team scheduling conflict",
      "Enhanced database performance",
      "Executed quality assurance check",
      "Generated performance insights",
      "Implemented security improvements",
      "Balanced resource distribution",
      "Streamlined workflow processes"
    ];
    
    const impacts = [
      "Reduced project timeline by 2 days",
      "Improved team productivity by 15%",
      "Eliminated 3 potential security risks",
      "Increased code quality score by 12%",
      "Enhanced system reliability by 8%",
      "Prevented 2 critical bugs from deployment",
      "Optimized resource utilization by 18%",
      "Decreased response time by 25%",
      "Improved user satisfaction by 9%",
      "Reduced technical debt by 14%"
    ];

    const randomAction = actions?.[Math.floor(Math.random() * actions?.length)];
    const randomImpact = impacts?.[Math.floor(Math.random() * impacts?.length)];

    setActionFeedback({
      agentName: agent?.name,
      action: randomAction,
      impact: randomImpact,
      timestamp: new Date()?.toLocaleTimeString()
    });

    // Update metrics
    setMetrics(prev => ({
      ...prev,
      totalActions: prev?.totalActions + 1,
      totalInteractions: prev?.totalInteractions + Math.floor(Math.random() * 5) + 1
    }));

    // Update agent performance data and mood
    setAgents(prev => prev?.map(a => {
      if (a?.id === agentId) {
        const newPerformanceData = [...a?.performanceData?.slice(1), Math.min(100, a?.efficiency + Math.floor(Math.random() * 5))];
        return {
          ...a,
          performanceData: newPerformanceData,
          efficiency: Math.min(100, a?.efficiency + Math.floor(Math.random() * 3)),
          lastActivity: `${randomAction} just now`,
          mood: 'working'
        };
      }
      return a;
    }));

    // Reset mood after 3 seconds
    setTimeout(() => {
      setAgents(prev => prev?.map(a => 
        a?.id === agentId ? { ...a, mood: 'satisfied' } : a
      ));
    }, 1500);

    setTimeout(() => {
      setAgents(prev => prev?.map(a => 
        a?.id === agentId ? { ...a, mood: 'active' } : a
      ));
    }, 4000);
  };

  // Auto-update performance data and metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prev => prev?.map(agent => ({
        ...agent,
        performanceData: [
          ...agent?.performanceData?.slice(1),
          Math.max(60, Math.min(100, agent?.performanceData?.[agent?.performanceData?.length - 1] + (Math.random() - 0.5) * 10))
        ],
        efficiency: Math.max(70, Math.min(100, agent?.efficiency + (Math.random() - 0.5) * 2))
      })));

      // Update system metrics
      setMetrics(prev => ({
        ...prev,
        averageEfficiency: Math.max(80, Math.min(95, prev?.averageEfficiency + (Math.random() - 0.5) * 3)),
        learningProgress: Math.max(80, Math.min(100, prev?.learningProgress + (Math.random() - 0.5) * 2))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={toggleSidebar} />
      <Sidebar isCollapsed={!sidebarExpanded} onToggle={toggleSidebar} />
      <main className={`transition-all duration-300 ${sidebarExpanded ? 'lg:ml-60' : 'lg:ml-16'} pt-16`}>
        <div className="p-6 max-w-7xl mx-auto">
          <Breadcrumb />
          
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground mb-2">
              AI Agents Overview
            </h1>
            <p className="text-muted-foreground">
              Monitor and manage autonomous AI agents handling project tasks and optimization
            </p>
          </motion.div>

          {/* Enhanced Metrics Section */}
          <AgentMetrics metrics={metrics} />

          {/* Agents Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {agents?.map((agent, index) => (
              <motion.div
                key={agent?.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <AgentCard
                  agent={agent}
                  onTriggerAction={handleTriggerAction}
                  onCardClick={handleCardClick}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced System Status Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 bg-card border border-border rounded-xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-success mb-1">{metrics?.systemStatus}</div>
                <div className="text-sm text-muted-foreground">System Health</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">{metrics?.totalActions}</div>
                <div className="text-sm text-muted-foreground">Total Actions</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">{metrics?.totalInteractions?.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Interactions</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-warning mb-1">{Math.round(metrics?.learningProgress)}%</div>
                <div className="text-sm text-muted-foreground">Learning Progress</div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                All agents operating within normal parameters. Last system check: {new Date()?.toLocaleTimeString()}
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      {/* Action Feedback Modal */}
      <ActionFeedback
        feedback={actionFeedback}
        onClose={() => setActionFeedback(null)}
      />
    </div>
  );
};

const AgentsOverview = () => {
  return (
    <NavigationProvider>
      <AgentsOverviewContent />
    </NavigationProvider>
  );
};

export default AgentsOverview;