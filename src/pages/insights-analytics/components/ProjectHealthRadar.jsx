import React from 'react';
import { motion } from 'framer-motion';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

const ProjectHealthRadar = ({ data, title = "Project Health Overview" }) => {
  const maxValue = Math.max(...data?.map(item => item?.current));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border rounded-lg p-6 shadow-elevation-1"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">
          AI-optimized performance across key project dimensions
        </p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <PolarGrid stroke="var(--color-border)" />
            <PolarAngleAxis 
              tick={{ fontSize: 12, fill: 'var(--color-foreground)' }}
              className="text-sm"
            />
            <PolarRadiusAxis 
              angle={90} 
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }}
            />
            <Radar
              name="Current Performance"
              dataKey="current"
              stroke="var(--color-accent)"
              fill="var(--color-accent)"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Radar
              name="Target Performance"
              dataKey="target"
              stroke="var(--color-success)"
              fill="transparent"
              strokeWidth={2}
              strokeDasharray="5 5"
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-popover)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              formatter={(value, name) => [
                `${value}%`,
                name === 'current' ? 'Current' : 'Target'
              ]}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span className="text-sm font-medium text-foreground">Current</span>
          </div>
          <p className="text-xs text-muted-foreground">AI-optimized performance</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <div className="w-3 h-1 bg-success rounded-full"></div>
            <span className="text-sm font-medium text-foreground">Target</span>
          </div>
          <p className="text-xs text-muted-foreground">Projected improvement</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectHealthRadar;