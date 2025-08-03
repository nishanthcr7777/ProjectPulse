import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './AppIcon';

const AgentLiveFeed = ({ agentName, agentIcon, agentColor }) => {
  const [feedEvents, setFeedEvents] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  // Event templates for different agents
  const eventTemplates = {
    'TaskMaster AI': [
      'Analyzed task priorities and optimized sprint backlog',
      'Reassigned 2 tasks to balance team workload',
      'Identified critical path dependencies',
      'Automated task status updates for 5 completed items',
      'Generated performance report for current sprint',
      'Suggested timeline adjustments for upcoming deliverables'
    ],
    'RiskGuard AI': [
      'Scanned 3 dependencies for potential risks',
      'Flagged medium-risk issue in payment integration',
      'Updated risk assessment matrix',
      'Monitored external API stability',
      'Generated risk mitigation recommendations',
      'Analyzed team capacity vs upcoming deadlines'
    ],
    'CodeReview AI': [
      'Reviewed 8 pull requests for quality compliance',
      'Detected 2 security vulnerabilities and flagged for review',
      'Automated code style corrections',
      'Updated test coverage analysis',
      'Performed static code analysis on latest commits',
      'Generated code quality metrics report'
    ],
    'TeamSync AI': [
      'Coordinated meeting schedules for 6 team members',
      'Resolved scheduling conflict for sprint planning',
      'Sent automated stand-up reminders',
      'Updated team availability matrix',
      'Facilitated cross-team communication',
      'Generated team productivity insights'
    ],
    'DataFlow AI': [
      'Optimized 12 database queries for better performance',
      'Implemented automatic scaling for API endpoints',
      'Monitored data pipeline health',
      'Updated backup and recovery procedures',
      'Analyzed API usage patterns',
      'Performed database maintenance tasks'
    ],
    'QualityCheck AI': [
      'Executed automated test suite - 847 tests passed',
      'Performed regression testing on latest build',
      'Updated test case documentation',
      'Analyzed user feedback for quality improvements',
      'Generated quality assurance report',
      'Monitored application performance metrics'
    ]
  };

  // Generate new events
  const generateEvent = () => {
    const templates = eventTemplates?.[agentName] || eventTemplates?.['TaskMaster AI'];
    const randomTemplate = templates?.[Math.floor(Math.random() * templates?.length)];
    
    return {
      id: Date.now(),
      message: randomTemplate,
      timestamp: new Date(),
      type: Math.random() > 0.7 ? 'important' : 'normal'
    };
  };

  // Initialize with some events and add new ones periodically
  useEffect(() => {
    // Initial events
    const initialEvents = Array.from({ length: 3 }, (_, i) => ({
      ...generateEvent(),
      id: i,
      timestamp: new Date(Date.now() - (i + 1) * 60000) // Past events
    }));
    
    setFeedEvents(initialEvents);

    // Add new event every 3-8 seconds
    const interval = setInterval(() => {
      const newEvent = generateEvent();
      setFeedEvents(prev => [newEvent, ...prev?.slice(0, 9)]); // Keep only last 10 events
    }, 3000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, [agentName]);

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return timestamp?.toLocaleDateString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg border border-gray-200 shadow-sm"
    >
      {/* Header */}
      <div 
        className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className={`p-1.5 rounded-lg ${agentColor}`}>
            <Icon name={agentIcon} size={16} className="text-white" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">Live Feed</h4>
            <p className="text-xs text-gray-500">{feedEvents?.length} recent events</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <Icon 
            name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
            size={16} 
            className="text-gray-400" 
          />
        </div>
      </div>
      {/* Feed Events */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100"
          >
            <div className="max-h-64 overflow-y-auto">
              {feedEvents?.map((event, index) => (
                <motion.div
                  key={event?.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-3 border-b border-gray-50 last:border-b-0 ${
                    event?.type === 'important' ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    <div className={`mt-1 w-1.5 h-1.5 rounded-full ${
                      event?.type === 'important' ? 'bg-blue-500' : 'bg-gray-400'
                    }`} />
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 leading-relaxed">
                        {event?.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatTime(event?.timestamp)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Footer */}
            <div className="p-3 bg-gray-50 text-center">
              <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                View Full Activity Log
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AgentLiveFeed;