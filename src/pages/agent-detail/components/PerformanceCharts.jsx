import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceCharts = ({ agentId, onNewLog }) => {
  const [sparklineData, setSparklineData] = useState([]);
  const [actionBreakdown, setActionBreakdown] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);

  const generateSparklineData = () => {
    const data = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now - i * 60 * 60 * 1000);
      data?.push({
        time: time?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        performance: Math.floor(Math.random() * 40) + 60,
        efficiency: Math.floor(Math.random() * 30) + 70,
        accuracy: Math.floor(Math.random() * 20) + 80
      });
    }
    
    return data;
  };

  const generateActionBreakdown = () => {
    return [
      { action: 'Task Completion', count: Math.floor(Math.random() * 20) + 15, color: '#10B981' },
      { action: 'Risk Assessment', count: Math.floor(Math.random() * 15) + 8, color: '#EF4444' },
      { action: 'Collaboration', count: Math.floor(Math.random() * 12) + 6, color: '#3B82F6' },
      { action: 'Analysis', count: Math.floor(Math.random() * 10) + 5, color: '#F59E0B' },
      { action: 'Decision Making', count: Math.floor(Math.random() * 8) + 3, color: '#8B5CF6' }
    ];
  };

  useEffect(() => {
    setSparklineData(generateSparklineData());
    setActionBreakdown(generateActionBreakdown());

    // Auto-update every 5 seconds
    const interval = setInterval(() => {
      setIsUpdating(true);
      setTimeout(() => {
        setSparklineData(generateSparklineData());
        setActionBreakdown(generateActionBreakdown());
        setIsUpdating(false);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (onNewLog) {
      // Update charts when new log is generated
      setIsUpdating(true);
      setTimeout(() => {
        setSparklineData(generateSparklineData());
        setActionBreakdown(generateActionBreakdown());
        setIsUpdating(false);
      }, 500);
    }
  }, [onNewLog]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.dataKey?.charAt(0)?.toUpperCase() + entry?.dataKey?.slice(1)}: {entry?.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const ActionTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground">Count: {payload?.[0]?.value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Performance Sparklines */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Live Performance</h3>
          <div className="flex items-center space-x-2">
            {isUpdating && (
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            )}
            <span className="text-xs text-muted-foreground">Updates every 5s</span>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="time" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickLine={false}
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="performance" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#3B82F6' }}
              />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#10B981' }}
              />
              <Line 
                type="monotone" 
                dataKey="accuracy" 
                stroke="#F59E0B" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#F59E0B' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-muted-foreground">Performance</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-muted-foreground">Efficiency</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-muted-foreground">Accuracy</span>
          </div>
        </div>
      </div>
      {/* Action Breakdown */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Action Breakdown</h3>
          <div className="flex items-center space-x-2">
            <Icon name="BarChart3" size={16} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Last 24 hours</span>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={actionBreakdown} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                type="number"
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                type="category"
                dataKey="action"
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickLine={false}
                width={100}
              />
              <Tooltip content={<ActionTooltip />} />
              <Bar 
                dataKey="count" 
                fill="#3B82F6"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Action Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
          {actionBreakdown?.map((action, index) => (
            <div key={index} className="text-center">
              <div 
                className="w-4 h-4 rounded-full mx-auto mb-2"
                style={{ backgroundColor: action?.color }}
              ></div>
              <div className="text-lg font-bold text-foreground">{action?.count}</div>
              <div className="text-xs text-muted-foreground">{action?.action}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;