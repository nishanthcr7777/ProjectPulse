import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';

const RiskProbabilityChart = ({ data, title = "Risk Probability Distribution" }) => {
  const COLORS = {
    'Low': 'var(--color-success)',
    'Medium': 'var(--color-warning)', 
    'High': 'var(--color-error)',
    'Critical': 'var(--color-destructive)'
  };

  const getRiskIcon = (level) => {
    switch(level) {
      case 'Low': return 'CheckCircle';
      case 'Medium': return 'AlertCircle';
      case 'High': return 'AlertTriangle';
      case 'Critical': return 'XCircle';
      default: return 'Circle';
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0];
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name={getRiskIcon(data?.name)} size={16} color={data?.color} />
            <span className="font-medium text-foreground">{data?.name} Risk</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {data?.value} issues ({((data?.value / data?.payload?.total) * 100)?.toFixed(1)}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const total = data?.reduce((sum, item) => sum + item?.value, 0);
  const dataWithTotal = data?.map(item => ({ ...item, total }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-card border border-border rounded-lg p-6 shadow-elevation-1"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">
            Current risk assessment across project areas
          </p>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-foreground">{total}</div>
          <div className="text-xs text-muted-foreground">Total Risks</div>
        </div>
      </div>
      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataWithTotal}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {dataWithTotal?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS?.[entry?.name]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {data?.map((item, index) => (
          <motion.div
            key={item?.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg"
          >
            <div 
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: COLORS?.[item?.name] }}
            ></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground truncate">
                  {item?.name}
                </span>
                <span className="text-sm text-muted-foreground ml-2">
                  {item?.value}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                {((item?.value / total) * 100)?.toFixed(1)}% of total
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RiskProbabilityChart;