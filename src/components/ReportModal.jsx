import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './AppIcon';
import Button from './ui/Button';

const ReportModal = ({ isOpen, onClose }) => {
  const [reportData] = useState({
    title: 'Simulation Summary Report – ProjectPulse AI',
    timestamp: new Date(),
    keyMetrics: {
      tasksRescheduled: 4,
      tasksReassigned: 2,
      riskReduction: 18,
      deliveryImprovement: 2,
      resourceUtilization: 7,
      agentDecisions: 12
    },
    agentDecisions: [
      {
        agent: 'Planner Agent',
        action: 'Rescheduled high-risk tasks and optimized sprint flow',
        impact: 'Reduced timeline by 1.5 days'
      },
      {
        agent: 'Risk Detector Agent',
        action: 'Flagged 3 dependencies and reduced risk score from 72 → 59',
        impact: '18% risk reduction'
      },
      {
        agent: 'Resource Agent',
        action: 'Reassigned 2 tasks to balance workload (Lisa → John)',
        impact: 'Improved team utilization by 7%'
      },
      {
        agent: 'Negotiator Agent',
        action: 'Resolved 1 resource conflict between Planner & Resource agents',
        impact: 'Prevented potential bottleneck'
      },
      {
        agent: 'Communication Agent',
        action: 'Sent 4 status updates to stakeholders',
        impact: 'Enhanced transparency and alignment'
      },
      {
        agent: 'Quality Compliance Agent',
        action: 'Flagged 1 compliance gap (fixed automatically)',
        impact: 'Avoided potential QA delays'
      }
    ],
    beforeAfterMetrics: [
      { metric: 'Overall Risk Score', before: 72, after: 59, change: -18, unit: '' },
      { metric: 'Average Task Delay (d)', before: 4.2, after: 2.8, change: -1.4, unit: 'd' },
      { metric: 'Resource Utilization', before: 68, after: 75, change: 7, unit: '%' },
      { metric: 'Predicted Delivery', before: 15, after: 13, change: -2, unit: 'd' }
    ],
    insights: [
      'High-risk backend task rescheduling reduced overall dependency risk',
      'Resource workload balanced → prevented future bottlenecks',
      'Predicted delivery improved by 2 days due to optimized task flow',
      'Compliance gap identified early → avoiding potential QA delays'
    ]
  });

  const exportReport = () => {
    const reportContent = `
SIMULATION SUMMARY REPORT
${reportData?.title}
Generated: ${reportData?.timestamp?.toLocaleString()}

KEY METRICS:
- Tasks Rescheduled: ${reportData?.keyMetrics?.tasksRescheduled}
- Tasks Reassigned: ${reportData?.keyMetrics?.tasksReassigned}
- Risk Reduction: ${reportData?.keyMetrics?.riskReduction}%
- Predicted Delivery Date Improvement: ${reportData?.keyMetrics?.deliveryImprovement} days earlier
- Resource Utilization Change: +${reportData?.keyMetrics?.resourceUtilization}% balanced load
- Agent Decisions Executed: ${reportData?.keyMetrics?.agentDecisions} actions

AGENT DECISIONS:
${reportData?.agentDecisions?.map(decision => 
  `${decision?.agent}: ${decision?.action} (${decision?.impact})`
)?.join('\n')}

BEFORE VS AFTER METRICS:
${reportData?.beforeAfterMetrics?.map(metric => 
  `${metric?.metric}: ${metric?.before}${metric?.unit} → ${metric?.after}${metric?.unit} (${metric?.change > 0 ? '+' : ''}${metric?.change}${metric?.unit})`
)?.join('\n')}

GENERATED INSIGHTS:
${reportData?.insights?.map((insight, index) => `${index + 1}. ${insight}`)?.join('\n')}

CONCLUSION:
Simulation completed successfully. AI agents collaborated to deliver an optimized project plan. All changes applied virtually – ready for review and approval.
    `?.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `simulation-report-${new Date()?.toISOString()?.split('T')?.[0]}.txt`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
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
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Icon name="FileText" size={24} className="text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{reportData?.title}</h2>
                <p className="text-gray-600 text-sm">
                  Generated on {reportData?.timestamp?.toLocaleString()}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                onClick={exportReport}
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
              >
                Export
              </Button>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <Icon name="X" size={20} />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-8">
            {/* Key Metrics */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {reportData?.keyMetrics?.tasksRescheduled}
                  </div>
                  <div className="text-sm text-gray-700">Tasks Rescheduled</div>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {reportData?.keyMetrics?.tasksReassigned}
                  </div>
                  <div className="text-sm text-gray-700">Tasks Reassigned</div>
                </div>
                
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {reportData?.keyMetrics?.riskReduction}%
                  </div>
                  <div className="text-sm text-gray-700">Risk Reduction</div>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {reportData?.keyMetrics?.deliveryImprovement}
                  </div>
                  <div className="text-sm text-gray-700">Days Earlier</div>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    +{reportData?.keyMetrics?.resourceUtilization}%
                  </div>
                  <div className="text-sm text-gray-700">Resource Balance</div>
                </div>
                
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-indigo-600">
                    {reportData?.keyMetrics?.agentDecisions}
                  </div>
                  <div className="text-sm text-gray-700">Agent Actions</div>
                </div>
              </div>
            </div>

            {/* Agent Decisions */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Breakdown by Agent</h3>
              <div className="space-y-4">
                {reportData?.agentDecisions?.map((decision, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-50 p-4 rounded-lg"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 mb-1">{decision?.agent}</div>
                        <div className="text-sm text-gray-700 mb-2">{decision?.action}</div>
                        <div className="text-xs text-green-600 font-medium">{decision?.impact}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Before vs After */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Before vs After Snapshot</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">
                        Metric
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">
                        Before
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">
                        After
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">
                        Change
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData?.beforeAfterMetrics?.map((metric, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="border border-gray-300 px-4 py-2 font-medium text-gray-900">
                          {metric?.metric}
                        </td>
                        <td className="border border-gray-300 px-4 py-2 text-gray-700">
                          {metric?.before}{metric?.unit}
                        </td>
                        <td className="border border-gray-300 px-4 py-2 text-gray-700">
                          {metric?.after}{metric?.unit}
                        </td>
                        <td className={`border border-gray-300 px-4 py-2 font-medium ${
                          metric?.change < 0 ? 'text-green-600' : 'text-blue-600'
                        }`}>
                          {metric?.change > 0 ? '+' : ''}{metric?.change}{metric?.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Generated Insights */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Insights</h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <ul className="space-y-2">
                  {reportData?.insights?.map((insight, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-700">
                      <Icon name="CheckCircle" size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Closing Note */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg text-center">
              <div className="flex items-center justify-center mb-3">
                <Icon name="CheckCircle" size={24} className="text-green-600 mr-2" />
                <span className="text-lg font-semibold text-gray-900">Simulation Complete</span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                "Simulation completed successfully. AI agents collaborated to deliver an optimized project plan. 
                All changes applied virtually – ready for review and approval."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ReportModal;