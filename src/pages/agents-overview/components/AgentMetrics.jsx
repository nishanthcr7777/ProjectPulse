import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const AgentMetrics = ({ metrics }) => {
  const metricCards = [
    {
      title: 'Total Actions Today',
      value: metrics?.totalActions,
      icon: 'Activity',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      title: 'Average Efficiency',
      value: `${metrics?.averageEfficiency}%`,
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'Active Agents',
      value: metrics?.activeAgents,
      icon: 'Bot',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'System Status',
      value: metrics?.systemStatus,
      icon: 'Shield',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metricCards?.map((metric, index) => (
        <motion.div
          key={metric?.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-card border border-border rounded-xl p-6 hover:shadow-elevation-2 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg ${metric?.bgColor} flex items-center justify-center`}>
              <Icon name={metric?.icon} size={24} className={metric?.color} />
            </div>
            <div className="text-right">
              <p className={`text-2xl font-bold ${metric?.color}`}>
                {metric?.value}
              </p>
            </div>
          </div>
          <p className="text-sm font-medium text-foreground">
            {metric?.title}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default AgentMetrics;