import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';

// Import dashboard components
import MetricCard from './components/MetricCard';
import ActivityFeed from './components/ActivityFeed';
import RiskDistributionChart from './components/RiskDistributionChart';
import TaskStatusChart from './components/TaskStatusChart';
import AgentSparklines from './components/AgentSparklines';
import SimulationModal from './components/SimulationModal';

// Import new components
import ProjectHealthScore from '../../components/ProjectHealthScore';
import AIPredictionWidget from '../../components/AIPredictionWidget';
import ComparisonModal from '../../components/ComparisonModal';
import MiniGanttChart from '../../components/MiniGanttChart';
import ReportModal from '../../components/ReportModal';
import useSound from '../../hooks/useSound';
import Icon from '../../components/AppIcon';


const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [simulationModalOpen, setSimulationModalOpen] = useState(false);
  const [comparisonModalOpen, setComparisonModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const { playSound, isMuted, toggleMute } = useSound();
  
  const [metrics, setMetrics] = useState({
    totalTasks: 142,
    completionRate: 73,
    riskIndex: 2.4,
    activeAgents: 4
  });
  const [showConfetti, setShowConfetti] = useState(false);

  // Auto-update metrics every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        totalTasks: prev?.totalTasks + Math.floor(Math.random() * 3),
        completionRate: Math.max(65, Math.min(85, prev?.completionRate + (Math.random() - 0.5) * 4)),
        riskIndex: Math.max(1.0, Math.min(4.0, prev?.riskIndex + (Math.random() - 0.5) * 0.3)),
        activeAgents: Math.max(3, Math.min(6, prev?.activeAgents + Math.floor((Math.random() - 0.5) * 2)))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
    playSound('click');
  };

  const handleRunSimulation = () => {
    setSimulationModalOpen(true);
    playSound('click');
  };

  const handleSimulationComplete = () => {
    setShowConfetti(true);
    playSound('success');
    setTimeout(() => setShowConfetti(false), 3000);
    
    // Update metrics after simulation
    setMetrics(prev => ({
      totalTasks: prev?.totalTasks + 12,
      completionRate: Math.min(95, prev?.completionRate + 8),
      riskIndex: Math.max(1.0, prev?.riskIndex - 0.5),
      activeAgents: prev?.activeAgents
    }));

    // Show report after simulation
    setTimeout(() => {
      setReportModalOpen(true);
    }, 1000);
  };

  const handleNewActivity = (activity) => {
    // Handle new activity from feed - could trigger metric updates
    if (activity?.type === 'task_completed') {
      setMetrics(prev => ({
        ...prev,
        completionRate: Math.min(100, prev?.completionRate + 0.5)
      }));
      playSound('notification');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)]?.map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: -10,
                rotate: 0,
              }}
              animate={{
                y: window.innerHeight + 10,
                rotate: 360,
                x: Math.random() * window.innerWidth,
              }}
              transition={{
                duration: 3,
                delay: Math.random() * 2,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      )}
      {/* Header */}
      <Header onSidebarToggle={handleSidebarToggle} isSidebarCollapsed={sidebarCollapsed} />
      {/* Sidebar */}
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={handleSidebarToggle} />
      {/* Main Content */}
      <main className={`pt-16 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      }`}>
        <div className="p-6 space-y-8">
          {/* Breadcrumb */}
          <Breadcrumb />

          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Monitor AI agent performance and project health metrics
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Sound Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                className="p-2"
              >
                <Icon name={isMuted ? 'VolumeX' : 'Volume2'} size={20} />
              </Button>
              
              {/* Comparison Mode */}
              <Button
                variant="outline"
                onClick={() => setComparisonModalOpen(true)}
                iconName="GitBranch"
                iconPosition="left"
              >
                Compare
              </Button>
              
              {/* Run Simulation */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={handleRunSimulation}
                  iconName="Zap"
                  iconPosition="left"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-elevation-2"
                >
                  Run Simulation
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Total Tasks"
              value={metrics?.totalTasks}
              icon="CheckSquare"
              trend="up"
              trendValue="+12"
              color="primary"
              delay={0}
            />
            <MetricCard
              title="Completion Rate"
              value={`${Math.round(metrics?.completionRate)}%`}
              icon="TrendingUp"
              trend="up"
              trendValue="+5%"
              color="success"
              delay={0.1}
            />
            <MetricCard
              title="Risk Index"
              value={metrics?.riskIndex?.toFixed(1)}
              icon="AlertTriangle"
              trend="down"
              trendValue="-0.3"
              color="warning"
              delay={0.2}
            />
            <MetricCard
              title="Active Agents"
              value={metrics?.activeAgents}
              icon="Bot"
              trend="up"
              trendValue="+1"
              color="accent"
              delay={0.3}
            />
          </div>

          {/* Enhanced Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Column - Project Health & AI Prediction */}
            <div className="xl:col-span-1 space-y-6">
              <ProjectHealthScore />
              <AIPredictionWidget />
            </div>

            {/* Middle Column - Activity Feed & Timeline */}
            <div className="xl:col-span-1 space-y-6">
              <ActivityFeed onNewActivity={handleNewActivity} />
              <MiniGanttChart />
            </div>

            {/* Right Column - Charts */}
            <div className="xl:col-span-1 space-y-6">
              <RiskDistributionChart />
              <TaskStatusChart />
            </div>
          </div>

          {/* Agent Performance Section */}
          <AgentSparklines />

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-card border border-border rounded-lg p-6 shadow-elevation-1"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="outline"
                iconName="Plus"
                iconPosition="left"
                fullWidth
                onClick={() => {
                  playSound('click');
                  window.location.href = '/task-board';
                }}
              >
                Add Task
              </Button>
              <Button
                variant="outline"
                iconName="Users"
                iconPosition="left"
                fullWidth
                onClick={() => {
                  playSound('click');
                  window.location.href = '/team-management';
                }}
              >
                Manage Team
              </Button>
              <Button
                variant="outline"
                iconName="Bot"
                iconPosition="left"
                fullWidth
                onClick={() => {
                  playSound('click');
                  window.location.href = '/agents-overview';
                }}
              >
                View Agents
              </Button>
              <Button
                variant="outline"
                iconName="BarChart3"
                iconPosition="left"
                fullWidth
                onClick={() => {
                  playSound('click');
                  window.location.href = '/insights-analytics';
                }}
              >
                View Insights
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
      {/* Modals */}
      <SimulationModal
        isOpen={simulationModalOpen}
        onClose={() => setSimulationModalOpen(false)}
        onComplete={handleSimulationComplete}
      />
      <ComparisonModal
        isOpen={comparisonModalOpen}
        onClose={() => setComparisonModalOpen(false)}
      />
      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;