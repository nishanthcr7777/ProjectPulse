import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ metric, index }) => {
  const getTrendColor = (trend) => {
    if (trend > 0) return 'text-success';
    if (trend < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getTrendIcon = (trend) => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-card border border-border rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${metric?.iconBg}`}>
          <Icon name={metric?.icon} size={24} color={metric?.iconColor} />
        </div>
        
        <div className={`flex items-center space-x-1 ${getTrendColor(metric?.trend)}`}>
          <Icon name={getTrendIcon(metric?.trend)} size={16} />
          <span className="text-sm font-medium">
            {metric?.trend > 0 ? '+' : ''}{metric?.trend}%
          </span>
        </div>
      </div>
      <div className="mb-2">
        <h3 className="text-2xl font-bold text-foreground">{metric?.value}</h3>
        <p className="text-sm text-muted-foreground">{metric?.label}</p>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{metric?.period}</span>
        <span className="flex items-center space-x-1">
          <Icon name="Clock" size={12} />
          <span>Updated {metric?.lastUpdated}</span>
        </span>
      </div>
      {metric?.progress && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{metric?.progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${metric?.progress}%` }}
              transition={{ duration: 1, delay: index * 0.2 }}
              className="bg-accent h-2 rounded-full"
            ></motion.div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default MetricCard;