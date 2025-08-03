import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SimulationModal = ({ isOpen, onClose, onComplete }) => {
  const [simulationStep, setSimulationStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [metrics, setMetrics] = useState({
    tasksOptimized: 0,
    efficiencyGain: 0,
    risksResolved: 0,
    timesSaved: 0
  });

  const simulationSteps = [
    {
      title: "Analyzing Current State",
      description: "AI agents are scanning project metrics and identifying optimization opportunities...",
      icon: "Search",
      duration: 2000
    },
    {
      title: "Optimizing Task Distribution",
      description: "Redistributing tasks based on team capacity and skill matching...",
      icon: "Shuffle",
      duration: 2500
    },
    {
      title: "Resolving Risk Factors",
      description: "Implementing automated risk mitigation strategies...",
      icon: "Shield",
      duration: 2000
    },
    {
      title: "Generating Performance Insights",
      description: "Creating actionable recommendations for project improvement...",
      icon: "BarChart3",
      duration: 1500
    }
  ];

  useEffect(() => {
    if (isOpen && !isRunning) {
      startSimulation();
    }
  }, [isOpen]);

  const startSimulation = () => {
    setIsRunning(true);
    setSimulationStep(0);
    setChartData([]);
    setMetrics({ tasksOptimized: 0, efficiencyGain: 0, risksResolved: 0, timesSaved: 0 });
    
    runSimulationSteps();
  };

  const runSimulationSteps = async () => {
    for (let i = 0; i < simulationSteps?.length; i++) {
      setSimulationStep(i);
      
      // Generate chart data during simulation
      const interval = setInterval(() => {
        setChartData(prev => {
          const newPoint = {
            time: prev?.length + 1,
            efficiency: Math.max(60, Math.min(100, 75 + Math.random() * 25)),
            tasks: Math.max(10, Math.min(50, 25 + Math.random() * 20)),
            risks: Math.max(0, Math.min(20, 15 - Math.random() * 10))
          };
          return [...prev, newPoint]?.slice(-10);
        });
      }, 200);

      // Update metrics progressively
      const metricsInterval = setInterval(() => {
        setMetrics(prev => ({
          tasksOptimized: Math.min(24, prev?.tasksOptimized + Math.floor(Math.random() * 3)),
          efficiencyGain: Math.min(18, prev?.efficiencyGain + Math.floor(Math.random() * 2)),
          risksResolved: Math.min(7, prev?.risksResolved + Math.floor(Math.random() * 2)),
          timesSaved: Math.min(12, prev?.timesSaved + Math.floor(Math.random() * 2))
        }));
      }, 300);

      await new Promise(resolve => setTimeout(resolve, simulationSteps[i].duration));
      
      clearInterval(interval);
      clearInterval(metricsInterval);
    }

    // Final metrics
    setMetrics({
      tasksOptimized: 24,
      efficiencyGain: 18,
      risksResolved: 7,
      timesSaved: 12
    });

    setIsRunning(false);
    
    // Trigger confetti effect
    if (onComplete) {
      setTimeout(() => onComplete(), 500);
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-foreground mb-2">Step {label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm text-muted-foreground">
              {entry?.name}: {entry?.value}
              {entry?.dataKey === 'efficiency' && '%'}
              {entry?.dataKey === 'risks' && ' risks'}
              {entry?.dataKey === 'tasks' && ' tasks'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-card border border-border rounded-xl shadow-elevation-3 w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">AI Simulation Running</h2>
                <p className="text-sm text-muted-foreground">Optimizing project performance in real-time</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6 max-h-[calc(90vh-120px)] overflow-y-auto">
            {/* Current Step */}
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon 
                    name={simulationSteps?.[simulationStep]?.icon || "Activity"} 
                    size={24} 
                    className="text-primary animate-pulse" 
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {simulationSteps?.[simulationStep]?.title}
              </h3>
              <p className="text-muted-foreground">
                {simulationSteps?.[simulationStep]?.description}
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center space-x-4">
              {simulationSteps?.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    index <= simulationStep 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {index < simulationStep ? (
                      <Icon name="Check" size={16} />
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < simulationSteps?.length - 1 && (
                    <div className={`w-12 h-0.5 mx-2 transition-colors ${
                      index < simulationStep ? 'bg-primary' : 'bg-muted'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Real-time Chart */}
            {chartData?.length > 0 && (
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="text-sm font-medium text-foreground mb-4">Real-time Performance Metrics</h4>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748B' }} />
                      <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Line 
                        type="monotone" 
                        dataKey="efficiency" 
                        stroke="#3B82F6" 
                        strokeWidth={2}
                        name="Efficiency"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="tasks" 
                        stroke="#10B981" 
                        strokeWidth={2}
                        name="Tasks"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="risks" 
                        stroke="#EF4444" 
                        strokeWidth={2}
                        name="Risks"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">{metrics?.tasksOptimized}</div>
                <div className="text-sm text-muted-foreground">Tasks Optimized</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-success mb-1">{metrics?.efficiencyGain}%</div>
                <div className="text-sm text-muted-foreground">Efficiency Gain</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-warning mb-1">{metrics?.risksResolved}</div>
                <div className="text-sm text-muted-foreground">Risks Resolved</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-accent mb-1">{metrics?.timesSaved}h</div>
                <div className="text-sm text-muted-foreground">Time Saved</div>
              </div>
            </div>

            {/* Action Buttons */}
            {!isRunning && (
              <div className="flex items-center justify-center space-x-4 pt-4">
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
                <Button onClick={startSimulation} iconName="RefreshCw" iconPosition="left">
                  Run Again
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SimulationModal;