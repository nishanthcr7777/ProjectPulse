import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';


const DecisionTimeline = ({ agentId }) => {
  const [selectedDecision, setSelectedDecision] = useState(null);

  const decisions = [
    {
      id: 1,
      title: 'Database Query Optimization',
      timestamp: new Date(Date.now() - 7200000),
      category: 'performance',
      impact: 'high',
      reasoning: `Analyzed query execution patterns and identified N+1 query issues in user authentication flow. Applied eager loading and query batching to reduce database calls from 150 to 3 per request.`,
      beforeMetrics: {
        responseTime: 2400,
        cpuUsage: 85,
        memoryUsage: 78,
        errorRate: 2.1
      },
      afterMetrics: {
        responseTime: 340,
        cpuUsage: 45,
        memoryUsage: 52,
        errorRate: 0.3
      },
      confidence: 94,
      stakeholders: ['Backend Team', 'DevOps', 'QA Team']
    },
    {
      id: 2,
      title: 'Security Vulnerability Patch',
      timestamp: new Date(Date.now() - 14400000),
      category: 'security',
      impact: 'critical',
      reasoning: `Detected potential SQL injection vulnerability in user input validation. Implemented parameterized queries and input sanitization across all API endpoints.`,
      beforeMetrics: {
        vulnerabilities: 3,
        securityScore: 72,
        riskLevel: 8,
        complianceScore: 78
      },
      afterMetrics: {
        vulnerabilities: 0,
        securityScore: 96,
        riskLevel: 2,
        complianceScore: 98
      },
      confidence: 98,
      stakeholders: ['Security Team', 'Backend Team', 'Compliance']
    },
    {
      id: 3,
      title: 'Resource Allocation Adjustment',
      timestamp: new Date(Date.now() - 21600000),
      category: 'infrastructure',
      impact: 'medium',
      reasoning: `Predicted traffic spike based on historical patterns and user behavior analysis. Preemptively scaled infrastructure to handle 300% increase in concurrent users.`,
      beforeMetrics: {
        serverLoad: 78,
        responseTime: 890,
        availability: 99.2,
        costEfficiency: 72
      },
      afterMetrics: {
        serverLoad: 45,
        responseTime: 420,
        availability: 99.9,
        costEfficiency: 89
      },
      confidence: 87,
      stakeholders: ['DevOps', 'Product Team', 'Finance']
    }
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'performance': return 'Zap';
      case 'security': return 'Shield';
      case 'infrastructure': return 'Server';
      default: return 'Brain';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'performance': return 'text-accent bg-accent/10';
      case 'security': return 'text-error bg-error/10';
      case 'infrastructure': return 'text-warning bg-warning/10';
      default: return 'text-primary bg-primary/10';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'critical': return 'text-error';
      case 'high': return 'text-warning';
      case 'medium': return 'text-accent';
      case 'low': return 'text-muted-foreground';
      default: return 'text-foreground';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const prepareComparisonData = (decision) => {
    const beforeData = Object.entries(decision?.beforeMetrics)?.map(([key, value]) => ({
      metric: key?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase()),
      before: value,
      after: decision?.afterMetrics?.[key]
    }));
    return beforeData;
  };

  const ComparisonTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.dataKey === 'before' ? 'Before' : 'After'}: {entry?.value}
              {entry?.dataKey === 'after' && payload?.[0] && (
                <span className={`ml-2 text-xs ${
                  entry?.value > payload?.[0]?.value ? 'text-success' : 'text-error'
                }`}>
                  ({entry?.value > payload?.[0]?.value ? '+' : ''}{((entry?.value - payload?.[0]?.value) / payload?.[0]?.value * 100)?.toFixed(1)}%)
                </span>
              )}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Decisions</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={16} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Last 24 hours</span>
        </div>
      </div>
      {/* Decision List */}
      <div className="space-y-4 mb-6">
        {decisions?.map((decision) => (
          <div
            key={decision?.id}
            className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
              selectedDecision?.id === decision?.id
                ? 'border-primary bg-primary/5' :'border-border hover:border-muted-foreground hover:bg-muted/50'
            }`}
            onClick={() => setSelectedDecision(selectedDecision?.id === decision?.id ? null : decision)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getCategoryColor(decision?.category)}`}>
                  <Icon name={getCategoryIcon(decision?.category)} size={16} />
                </div>
                
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-foreground mb-1">{decision?.title}</h4>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>{formatTime(decision?.timestamp)}</span>
                    <span className={`font-medium ${getImpactColor(decision?.impact)}`}>
                      {decision?.impact?.toUpperCase()} IMPACT
                    </span>
                    <span>Confidence: {decision?.confidence}%</span>
                  </div>
                </div>
              </div>
              
              <Icon 
                name={selectedDecision?.id === decision?.id ? 'ChevronUp' : 'ChevronDown'} 
                size={16} 
                className="text-muted-foreground"
              />
            </div>

            {/* Expanded Details */}
            {selectedDecision?.id === decision?.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="mb-4">
                  <h5 className="text-sm font-medium text-foreground mb-2">Reasoning</h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">{decision?.reasoning}</p>
                </div>

                {/* Before vs After Comparison */}
                <div className="mb-4">
                  <h5 className="text-sm font-medium text-foreground mb-3">Impact Analysis</h5>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={prepareComparisonData(decision)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis 
                          dataKey="metric" 
                          stroke="var(--color-muted-foreground)"
                          fontSize={11}
                          tickLine={false}
                          angle={-45}
                          textAnchor="end"
                          height={60}
                        />
                        <YAxis 
                          stroke="var(--color-muted-foreground)"
                          fontSize={11}
                          tickLine={false}
                        />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Bar dataKey="before" fill="#94A3B8" name="Before" />
                        <Bar dataKey="after" fill="#3B82F6" name="After" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Stakeholders */}
                <div>
                  <h5 className="text-sm font-medium text-foreground mb-2">Stakeholders Notified</h5>
                  <div className="flex flex-wrap gap-2">
                    {decision?.stakeholders?.map((stakeholder, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground"
                      >
                        <Icon name="Users" size={10} className="mr-1" />
                        {stakeholder}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{decisions?.length}</div>
          <div className="text-xs text-muted-foreground">Decisions Made</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-success">
            {Math.round(decisions?.reduce((acc, d) => acc + d?.confidence, 0) / decisions?.length)}%
          </div>
          <div className="text-xs text-muted-foreground">Avg Confidence</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-accent">
            {decisions?.filter(d => d?.impact === 'high' || d?.impact === 'critical')?.length}
          </div>
          <div className="text-xs text-muted-foreground">High Impact</div>
        </div>
      </div>
    </div>
  );
};

export default DecisionTimeline;