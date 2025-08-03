import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './AppIcon';
import Button from './ui/Button';

const ComparisonModal = ({ isOpen, onClose }) => {
  const [comparisonData] = useState({
    before: {
      riskScore: 72,
      taskDelay: 4.2,
      resourceUtilization: 68,
      predictedDelivery: 15,
      taskBreakdown: {
        todo: 45,
        inProgress: 23,
        done: 18
      },
      teamWorkload: [
        { name: 'Sarah Chen', workload: 85 },
        { name: 'Marcus Rodriguez', workload: 92 },
        { name: 'Emily Watson', workload: 45 },
        { name: 'David Kim', workload: 78 }
      ]
    },
    after: {
      riskScore: 59,
      taskDelay: 2.8,
      resourceUtilization: 75,
      predictedDelivery: 13,
      taskBreakdown: {
        todo: 38,
        inProgress: 28,
        done: 20
      },
      teamWorkload: [
        { name: 'Sarah Chen', workload: 78 },
        { name: 'Marcus Rodriguez', workload: 85 },
        { name: 'Emily Watson', workload: 62 },
        { name: 'David Kim', workload: 73 }
      ]
    }
  });

  const calculateChange = (before, after, suffix = '') => {
    const change = after - before;
    const isPositive = change > 0;
    const isImprovement = suffix === '%' || suffix === 'd' ? change < 0 : change > 0;
    
    return {
      value: Math.abs(change)?.toFixed(1),
      isPositive,
      isImprovement,
      symbol: change > 0 ? '+' : '',
      suffix
    };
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
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Before vs After Simulation</h2>
              <p className="text-gray-600 mt-1">Compare project metrics before and after AI optimization</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            {/* Key Metrics Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { 
                  label: 'Risk Score', 
                  before: comparisonData?.before?.riskScore, 
                  after: comparisonData?.after?.riskScore,
                  suffix: ''
                },
                { 
                  label: 'Avg Task Delay', 
                  before: comparisonData?.before?.taskDelay, 
                  after: comparisonData?.after?.taskDelay,
                  suffix: 'd'
                },
                { 
                  label: 'Resource Utilization', 
                  before: comparisonData?.before?.resourceUtilization, 
                  after: comparisonData?.after?.resourceUtilization,
                  suffix: '%'
                },
                { 
                  label: 'Predicted Delivery', 
                  before: comparisonData?.before?.predictedDelivery, 
                  after: comparisonData?.after?.predictedDelivery,
                  suffix: 'd'
                }
              ]?.map((metric, index) => {
                const change = calculateChange(metric?.before, metric?.after, metric?.suffix);
                
                return (
                  <motion.div
                    key={metric?.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                  >
                    <h3 className="text-sm font-medium text-gray-700 mb-3">{metric?.label}</h3>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-gray-600">
                          {metric?.before}{metric?.suffix}
                        </div>
                        <div className="text-xs text-gray-500">Before</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-gray-900">
                          {metric?.after}{metric?.suffix}
                        </div>
                        <div className="text-xs text-gray-500">After</div>
                      </div>
                    </div>
                    <div className="text-center">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        change?.isImprovement 
                          ? 'bg-green-100 text-green-800' :'bg-red-100 text-red-800'
                      }`}>
                        <Icon 
                          name={change?.isImprovement ? 'TrendingUp' : 'TrendingDown'} 
                          size={12} 
                          className="mr-1" 
                        />
                        {change?.symbol}{change?.value}{metric?.suffix}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Split View */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Before Section */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
                  Before Simulation
                </h3>
                
                {/* Task Breakdown */}
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Task Distribution</h4>
                  <div className="space-y-2">
                    {Object.entries(comparisonData?.before?.taskBreakdown)?.map(([status, count]) => (
                      <div key={status} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 capitalize">
                          {status === 'inProgress' ? 'In Progress' : status}
                        </span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-red-400 h-2 rounded-full"
                              style={{ width: `${(count / 86) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team Workload */}
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Team Workload</h4>
                  <div className="space-y-3">
                    {comparisonData?.before?.teamWorkload?.map((member, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">{member?.name}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                member?.workload >= 90 ? 'bg-red-500' : 
                                member?.workload >= 70 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${member?.workload}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{member?.workload}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* After Section */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                  After Simulation
                </h3>
                
                {/* Task Breakdown */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Task Distribution</h4>
                  <div className="space-y-2">
                    {Object.entries(comparisonData?.after?.taskBreakdown)?.map(([status, count]) => (
                      <div key={status} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 capitalize">
                          {status === 'inProgress' ? 'In Progress' : status}
                        </span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-400 h-2 rounded-full"
                              style={{ width: `${(count / 86) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team Workload */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Team Workload</h4>
                  <div className="space-y-3">
                    {comparisonData?.after?.teamWorkload?.map((member, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">{member?.name}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                member?.workload >= 90 ? 'bg-red-500' : 
                                member?.workload >= 70 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${member?.workload}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{member?.workload}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Optimization Summary</h3>
              <div className="text-sm text-gray-700 space-y-2">
                <p>• <strong>Risk Reduction:</strong> 18% improvement in overall project risk score</p>
                <p>• <strong>Timeline Optimization:</strong> 2 days earlier delivery prediction</p>
                <p>• <strong>Resource Balance:</strong> +7% improvement in team utilization</p>
                <p>• <strong>Task Flow:</strong> Enhanced task progression and reduced bottlenecks</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ComparisonModal;