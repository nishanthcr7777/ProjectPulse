import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from './AppIcon';

const AIPredictionWidget = () => {
  const [prediction, setPrediction] = useState({
    completionDays: 13,
    confidence: 87,
    factors: [
      { name: 'Current velocity', impact: 'positive', weight: 'high' },
      { name: 'Resource availability', impact: 'positive', weight: 'medium' },
      { name: 'Technical complexity', impact: 'neutral', weight: 'medium' },
      { name: 'External dependencies', impact: 'negative', weight: 'low' }
    ],
    trend: 'improving',
    lastUpdated: new Date()
  });

  // Update prediction every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPrediction(prev => ({
        ...prev,
        completionDays: Math.max(8, Math.min(20, prev?.completionDays + (Math.random() - 0.5) * 2)),
        confidence: Math.max(70, Math.min(95, prev?.confidence + (Math.random() - 0.5) * 5)),
        trend: Math.random() > 0.5 ? 'improving' : 'stable',
        lastUpdated: new Date()
      }));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'positive': return 'text-green-600 bg-green-100';
      case 'negative': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getWeightIcon = (weight) => {
    switch (weight) {
      case 'high': return 'TrendingUp';
      case 'medium': return 'Minus';
      default: return 'TrendingDown';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Icon name="Brain" size={24} className="text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Prediction</h3>
            <p className="text-sm text-gray-500">
              Updated {prediction?.lastUpdated?.toLocaleTimeString()}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Icon 
            name={prediction?.trend === 'improving' ? 'TrendingUp' : 'Minus'} 
            size={16} 
            className={prediction?.trend === 'improving' ? 'text-green-500' : 'text-yellow-500'} 
          />
          <span className="text-sm text-gray-500 capitalize">{prediction?.trend}</span>
        </div>
      </div>
      {/* Main Prediction */}
      <div className="text-center mb-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
        <div className="text-3xl font-bold text-gray-900 mb-1">
          {Math.round(prediction?.completionDays)} days
        </div>
        <div className="text-sm text-gray-600 mb-2">Predicted Completion</div>
        <div className="flex items-center justify-center space-x-2">
          <div className="w-20 bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-purple-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${prediction?.confidence}%` }}
              transition={{ duration: 1 }}
            />
          </div>
          <span className="text-sm font-medium text-purple-600">
            {Math.round(prediction?.confidence)}% confidence
          </span>
        </div>
      </div>
      {/* Influencing Factors */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Key Factors</h4>
        
        {prediction?.factors?.map((factor, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <Icon 
                name={getWeightIcon(factor?.weight)} 
                size={16} 
                className="text-gray-500" 
              />
              <span className="text-sm text-gray-700">{factor?.name}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className={`text-xs px-2 py-1 rounded-full ${getImpactColor(factor?.impact)}`}>
                {factor?.impact}
              </span>
              <span className="text-xs text-gray-500 capitalize">
                {factor?.weight}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">
            {Math.round(prediction?.completionDays * 0.7)}d
          </div>
          <div className="text-xs text-gray-500">Best case</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">
            {Math.round(prediction?.completionDays * 1.3)}d
          </div>
          <div className="text-xs text-gray-500">Worst case</div>
        </div>
      </div>
    </motion.div>
  );
};

export default AIPredictionWidget;