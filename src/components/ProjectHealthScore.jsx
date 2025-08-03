import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from './AppIcon';

const ProjectHealthScore = () => {
  const [healthData, setHealthData] = useState({
    overallScore: 78,
    riskScore: 85,
    progressScore: 73,
    resourceScore: 76,
    breakdown: {
      technical: 82,
      timeline: 71,
      budget: 79,
      team: 84,
      quality: 88
    }
  });

  // Update health score every 10 seconds with fake data
  useEffect(() => {
    const interval = setInterval(() => {
      setHealthData(prev => ({
        overallScore: Math.max(60, Math.min(95, prev?.overallScore + (Math.random() - 0.5) * 6)),
        riskScore: Math.max(60, Math.min(95, prev?.riskScore + (Math.random() - 0.5) * 4)),
        progressScore: Math.max(60, Math.min(95, prev?.progressScore + (Math.random() - 0.5) * 5)),
        resourceScore: Math.max(60, Math.min(95, prev?.resourceScore + (Math.random() - 0.5) * 4)),
        breakdown: {
          technical: Math.max(60, Math.min(95, prev?.breakdown?.technical + (Math.random() - 0.5) * 3)),
          timeline: Math.max(60, Math.min(95, prev?.breakdown?.timeline + (Math.random() - 0.5) * 4)),
          budget: Math.max(60, Math.min(95, prev?.breakdown?.budget + (Math.random() - 0.5) * 3)),
          team: Math.max(60, Math.min(95, prev?.breakdown?.team + (Math.random() - 0.5) * 2)),
          quality: Math.max(60, Math.min(95, prev?.breakdown?.quality + (Math.random() - 0.5) * 3))
        }
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-500';
    if (score >= 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-green-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Icon name="Activity" size={24} className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Project Health Score</h3>
            <p className="text-sm text-gray-500">Composite score based on multiple factors</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className={`text-3xl font-bold ${getScoreColor(healthData?.overallScore)}`}>
            {Math.round(healthData?.overallScore)}
          </div>
          <div className="text-sm text-gray-500">Overall</div>
        </div>
      </div>
      {/* Score Components */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className={`p-3 rounded-lg ${getScoreBg(healthData?.riskScore)}`}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Risk</span>
            <span className={`font-bold ${getScoreColor(healthData?.riskScore)}`}>
              {Math.round(healthData?.riskScore)}
            </span>
          </div>
        </div>
        
        <div className={`p-3 rounded-lg ${getScoreBg(healthData?.progressScore)}`}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className={`font-bold ${getScoreColor(healthData?.progressScore)}`}>
              {Math.round(healthData?.progressScore)}
            </span>
          </div>
        </div>
        
        <div className={`p-3 rounded-lg ${getScoreBg(healthData?.resourceScore)}`}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Resources</span>
            <span className={`font-bold ${getScoreColor(healthData?.resourceScore)}`}>
              {Math.round(healthData?.resourceScore)}
            </span>
          </div>
        </div>
      </div>
      {/* Detailed Breakdown */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Detailed Breakdown</h4>
        
        {Object.entries(healthData?.breakdown)?.map(([key, value]) => (
          <div key={key} className="flex items-center justify-between">
            <span className="text-sm text-gray-600 capitalize">{key}</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <motion.div
                  className={`h-2 rounded-full ${value >= 85 ? 'bg-green-500' : value >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
              </div>
              <span className={`text-sm font-medium ${getScoreColor(value)}`}>
                {Math.round(value)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectHealthScore;