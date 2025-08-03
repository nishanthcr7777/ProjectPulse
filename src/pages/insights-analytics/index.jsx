import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumb from '../../components/ui/Breadcrumb';
import NavigationProvider, { useNavigation } from '../../components/ui/NavigationProvider';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import components
import DecisionCard from './components/DecisionCard';
import ProjectHealthRadar from './components/ProjectHealthRadar';
import MetricCard from './components/MetricCard';
import PredictiveTimeline from './components/PredictiveTimeline';
import RiskProbabilityChart from './components/RiskProbabilityChart';
import TypewriterText from './components/TypewriterText';
import ExportModal from './components/ExportModal';

const InsightsAnalytics = () => {
  const { sidebarExpanded, toggleSidebar } = useNavigation();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showNewInsight, setShowNewInsight] = useState(false);
  const [newInsightText, setNewInsightText] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Mock data for major AI decisions
  const majorDecisions = [
    {
      id: 1,
      title: "Resource Reallocation for Critical Path Optimization",
      description: "AI agent identified bottleneck in frontend development and automatically redistributed 2 senior developers from testing phase to accelerate delivery.",
      timestamp: "2 hours ago",
      agent: "ResourceOptimizer",
      duration: "15 minutes",
      category: "Resource Management",
      impact: 23,
      chartData: [
        { metric: "Velocity", before: 65, after: 88 },
        { metric: "Quality", before: 82, after: 85 },
        { metric: "Risk", before: 45, after: 28 },
        { metric: "Efficiency", before: 71, after: 92 }
      ],
      insights: [
        "Identified critical path delay in UI component development affecting 3 downstream tasks",
        "Automated skill-matching algorithm found optimal developer reassignment with 94% confidence",
        "Predicted 18% faster delivery with minimal quality impact based on historical patterns",
        "Risk mitigation strategy implemented to prevent similar bottlenecks in future sprints"
      ],
      affectedAreas: ["Frontend Development", "Testing Phase", "Sprint Planning", "Resource Allocation"]
    },
    {
      id: 2,
      title: "Automated Risk Mitigation for Security Vulnerabilities",
      description: "AI system detected potential security risks in third-party dependencies and initiated automated patching workflow with stakeholder notifications.",
      timestamp: "6 hours ago",
      agent: "SecurityGuard",
      duration: "8 minutes",
      category: "Security & Compliance",
      impact: 31,
      chartData: [
        { metric: "Security", before: 72, after: 95 },
        { metric: "Compliance", before: 88, after: 94 },
        { metric: "Risk", before: 67, after: 23 },
        { metric: "Stability", before: 85, after: 91 }
      ],
      insights: [
        "Detected 4 high-severity vulnerabilities in npm packages using real-time threat intelligence",
        "Automated patch compatibility testing completed with 100% success rate",
        "Stakeholder notification system triggered immediate security team response",
        "Implemented continuous monitoring to prevent future security debt accumulation"
      ],
      affectedAreas: ["Security Compliance", "Dependency Management", "Code Quality", "Risk Assessment"]
    },
    {
      id: 3,
      title: "Dynamic Sprint Planning Based on Team Performance Analytics",
      description: "AI analyzed team velocity patterns and automatically adjusted sprint capacity, redistributing 12 story points to optimize delivery timeline.",
      timestamp: "1 day ago",
      agent: "SprintOptimizer",
      duration: "22 minutes",
      category: "Sprint Planning",
      impact: 18,
      chartData: [
        { metric: "Velocity", before: 78, after: 89 },
        { metric: "Burndown", before: 65, after: 82 },
        { metric: "Quality", before: 91, after: 93 },
        { metric: "Satisfaction", before: 76, after: 88 }
      ],
      insights: [
        "Historical velocity analysis revealed 15% capacity underutilization in current sprint",
        "Team performance patterns indicated optimal story point distribution for maximum throughput",
        "Automated task complexity assessment using machine learning models with 89% accuracy",
        "Predictive analytics suggest 12% improvement in sprint completion rates"
      ],
      affectedAreas: ["Sprint Planning", "Capacity Management", "Team Performance", "Delivery Timeline"]
    }
  ];

  // Mock data for key metrics
  const keyMetrics = [
    {
      label: "AI Decision Accuracy",
      value: "94.2%",
      trend: 8.3,
      period: "Last 30 days",
      lastUpdated: "2 min ago",
      icon: "Brain",
      iconColor: "white",
      iconBg: "bg-accent",
      progress: 94
    },
    {
      label: "Project Efficiency Gain",
      value: "+27%",
      trend: 12.5,
      period: "vs Previous Quarter",
      lastUpdated: "5 min ago",
      icon: "TrendingUp",
      iconColor: "white",
      iconBg: "bg-success",
      progress: 73
    },
    {
      label: "Risk Mitigation Rate",
      value: "89.1%",
      trend: -2.1,
      period: "Current Sprint",
      lastUpdated: "1 min ago",
      icon: "Shield",
      iconColor: "white",
      iconBg: "bg-warning",
      progress: 89
    },
    {
      label: "Team Satisfaction Score",
      value: "8.7/10",
      trend: 15.2,
      period: "Monthly Average",
      lastUpdated: "10 min ago",
      icon: "Heart",
      iconColor: "white",
      iconBg: "bg-error",
      progress: 87
    }
  ];

  // Mock data for project health radar
  const projectHealthData = [
    { dimension: "Timeline", current: 85, target: 90 },
    { dimension: "Budget", current: 92, target: 95 },
    { dimension: "Quality", current: 88, target: 85 },
    { dimension: "Resources", current: 76, target: 80 },
    { dimension: "Risk", current: 82, target: 90 },
    { dimension: "Satisfaction", current: 89, target: 85 }
  ];

  // Mock data for predictive timeline
  const timelineData = [
    { date: "Dec 1", completion: 45, upperBound: 50, lowerBound: 40 },
    { date: "Dec 8", completion: 58, upperBound: 65, lowerBound: 52 },
    { date: "Dec 15", completion: 72, upperBound: 80, lowerBound: 65 },
    { date: "Dec 22", completion: 83, upperBound: 92, lowerBound: 75 },
    { date: "Dec 29", completion: 91, upperBound: 98, lowerBound: 85 },
    { date: "Jan 5", completion: 96, upperBound: 100, lowerBound: 92 },
    { date: "Jan 12", completion: 100, upperBound: 100, lowerBound: 98 }
  ];

  // Mock data for risk probability
  const riskData = [
    { name: "Low", value: 12 },
    { name: "Medium", value: 8 },
    { name: "High", value: 3 },
    { name: "Critical", value: 1 }
  ];

  const newInsights = [
    "AI analysis reveals optimal task sequencing could reduce project timeline by 12 days while maintaining quality standards.",
    "Machine learning model identifies 3 team members showing signs of burnout - recommending workload redistribution.",
    "Predictive analytics suggest implementing automated testing could prevent 89% of potential deployment issues.",
    "Resource optimization algorithm recommends hiring 1 additional backend developer to eliminate critical path bottleneck.",
    "Risk assessment model predicts 94% success probability for current sprint with recommended mitigation strategies."
  ];

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setShowNewInsight(false);
    
    setTimeout(() => {
      const randomInsight = newInsights?.[Math.floor(Math.random() * newInsights?.length)];
      setNewInsightText(randomInsight);
      setIsAnalyzing(false);
      setShowNewInsight(true);
      setRefreshKey(prev => prev + 1);
    }, 3000);
  };

  const handleInsightComplete = () => {
    // Trigger confetti or other celebration effects
    console.log('New insight generated successfully!');
  };

  // Auto-refresh charts every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey(prev => prev + 1);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={toggleSidebar} />
      <Sidebar isCollapsed={!sidebarExpanded} onToggle={toggleSidebar} />
      <main className={`pt-16 transition-all duration-300 ${
        sidebarExpanded ? 'lg:ml-60' : 'lg:ml-16'
      }`}>
        <div className="p-6 max-w-7xl mx-auto">
          <Breadcrumb />
          
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Insights & Analytics
              </h1>
              <p className="text-muted-foreground">
                AI-powered project intelligence and strategic decision support
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button
                variant="outline"
                onClick={() => setShowExportModal(true)}
                iconName="Download"
                iconPosition="left"
              >
                Export Report
              </Button>
              
              <Button
                onClick={handleRunAnalysis}
                loading={isAnalyzing}
                iconName="Brain"
                iconPosition="left"
                className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70"
              >
                {isAnalyzing ? 'Analyzing...' : 'Run New Analysis'}
              </Button>
            </div>
          </div>

          {/* New Insight Alert */}
          <AnimatePresence>
            {showNewInsight && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className="mb-8 p-6 bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-lg"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Lightbulb" size={20} color="white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">
                      🎉 New AI Insight Generated
                    </h3>
                    <TypewriterText
                      text={newInsightText}
                      speed={30}
                      onComplete={handleInsightComplete}
                      className="text-muted-foreground"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {keyMetrics?.map((metric, index) => (
              <MetricCard key={`${metric?.label}-${refreshKey}`} metric={metric} index={index} />
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ProjectHealthRadar key={`radar-${refreshKey}`} data={projectHealthData} />
            <RiskProbabilityChart key={`risk-${refreshKey}`} data={riskData} />
          </div>

          {/* Predictive Timeline */}
          <div className="mb-8">
            <PredictiveTimeline key={`timeline-${refreshKey}`} data={timelineData} />
          </div>

          {/* Major AI Decisions */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Recent AI Decisions
                </h2>
                <p className="text-sm text-muted-foreground">
                  Last 3 major autonomous decisions with quantifiable impact
                </p>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Auto-refreshing every 30s</span>
              </div>
            </div>

            <div className="space-y-6">
              {majorDecisions?.map((decision, index) => (
                <DecisionCard 
                  key={`${decision?.id}-${refreshKey}`} 
                  decision={decision} 
                  index={index} 
                />
              ))}
            </div>
          </div>

          {/* Footer Stats */}
          <div className="bg-muted/30 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-foreground mb-1">247</div>
                <div className="text-sm text-muted-foreground">Total AI Decisions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground mb-1">$127K</div>
                <div className="text-sm text-muted-foreground">Cost Savings Generated</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground mb-1">18.5 Days</div>
                <div className="text-sm text-muted-foreground">Time Saved This Quarter</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Export Modal */}
      <ExportModal 
        isOpen={showExportModal} 
        onClose={() => setShowExportModal(false)} 
      />
    </div>
  );
};

const InsightsAnalyticsPage = () => {
  return (
    <NavigationProvider>
      <InsightsAnalytics />
    </NavigationProvider>
  );
};

export default InsightsAnalyticsPage;