import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DecisionCard = ({ decision, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getImpactColor = (impact) => {
    if (impact >= 20) return 'text-success';
    if (impact >= 10) return 'text-warning';
    return 'text-error';
  };

  const getImpactIcon = (impact) => {
    if (impact >= 20) return 'TrendingUp';
    if (impact >= 10) return 'Minus';
    return 'TrendingDown';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card border border-border rounded-lg shadow-elevation-1 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm font-medium text-muted-foreground">
                {decision?.timestamp}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {decision?.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {decision?.description}
            </p>
          </div>
          
          <div className="flex items-center space-x-3 ml-4">
            <div className="text-right">
              <div className={`flex items-center space-x-1 ${getImpactColor(decision?.impact)}`}>
                <Icon name={getImpactIcon(decision?.impact)} size={16} />
                <span className="font-semibold">+{decision?.impact}%</span>
              </div>
              <span className="text-xs text-muted-foreground">Impact</span>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-8 h-8"
            >
              <Icon 
                name={isExpanded ? "ChevronUp" : "ChevronDown"} 
                size={16} 
              />
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Bot" size={14} className="text-accent" />
            <span className="text-muted-foreground">Agent: {decision?.agent}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">{decision?.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">{decision?.category}</span>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-border"
          >
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-foreground mb-3">Before vs After Analysis</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={decision?.chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis 
                          dataKey="metric" 
                          tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                        />
                        <YAxis 
                          tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'var(--color-popover)',
                            border: '1px solid var(--color-border)',
                            borderRadius: '8px'
                          }}
                        />
                        <Bar dataKey="before" fill="var(--color-muted)" name="Before" />
                        <Bar dataKey="after" fill="var(--color-accent)" name="After" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-3">Key Insights</h4>
                  <div className="space-y-3">
                    {decision?.insights?.map((insight, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm text-muted-foreground">{insight}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-border">
                    <h5 className="font-medium text-foreground mb-2">Affected Areas</h5>
                    <div className="flex flex-wrap gap-2">
                      {decision?.affectedAreas?.map((area, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DecisionCard;