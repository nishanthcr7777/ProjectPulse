import React from 'react';
import { motion } from 'framer-motion';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const PredictiveTimeline = ({ data, title = "Project Timeline Forecast" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border rounded-lg p-6 shadow-elevation-1"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">
            AI-powered delivery predictions with confidence intervals
          </p>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <Icon name="Brain" size={16} className="text-accent" />
          <span className="text-muted-foreground">AI Confidence: 87%</span>
        </div>
      </div>
      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-popover)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }}
              formatter={(value, name) => [
                `${value}%`,
                name === 'completion' ? 'Completion' : 
                name === 'upperBound' ? 'Best Case' : 'Worst Case'
              ]}
            />
            <Area
              dataKey="upperBound"
              stackId="1"
              stroke="transparent"
              fill="var(--color-success)"
              fillOpacity={0.1}
            />
            <Area
              dataKey="lowerBound"
              stackId="1"
              stroke="transparent"
              fill="var(--color-error)"
              fillOpacity={0.1}
            />
            <Line
              type="monotone"
              dataKey="completion"
              stroke="var(--color-accent)"
              strokeWidth={3}
              dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-3 bg-muted rounded-lg">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="Calendar" size={14} className="text-success" />
            <span className="text-sm font-medium text-foreground">Best Case</span>
          </div>
          <p className="text-xs text-muted-foreground">Dec 15, 2024</p>
        </div>
        
        <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="Target" size={14} className="text-accent" />
            <span className="text-sm font-medium text-foreground">Most Likely</span>
          </div>
          <p className="text-xs text-muted-foreground">Jan 8, 2025</p>
        </div>
        
        <div className="p-3 bg-muted rounded-lg">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="AlertTriangle" size={14} className="text-error" />
            <span className="text-sm font-medium text-foreground">Worst Case</span>
          </div>
          <p className="text-xs text-muted-foreground">Feb 2, 2025</p>
        </div>
      </div>
    </motion.div>
  );
};

export default PredictiveTimeline;