import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';
import AgentLiveFeed from '../../../components/AgentLiveFeed';
import AgentChatModal from '../../../components/AgentChatModal';
import useSound from '../../../hooks/useSound';

const AgentCard = ({ agent, onTriggerAction, onCardClick }) => {
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mood, setMood] = useState('active');
  const [showChat, setShowChat] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const { playSound } = useSound();

  const handleTraining = () => {
    if (isTraining) return;
    
    setIsTraining(true);
    setTrainingProgress(0);
    setMood('learning');
    playSound('click');

    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsTraining(false);
          setMood('satisfied');
          playSound('success');
          
          // Reset mood after 3 seconds
          setTimeout(() => setMood('active'), 3000);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
    setMood(isPaused ? 'active' : 'idle');
    playSound('click');
  };

  const handleAvatarDoubleClick = () => {
    setAnimationKey(prev => prev + 1);
    playSound('success');
  };

  const handleAssignTask = () => {
    const tasks = [
      'Optimize API performance',
      'Review security protocols',
      'Update documentation',
      'Analyze user feedback',
      'Prepare status report'
    ];
    
    const randomTask = tasks?.[Math.floor(Math.random() * tasks?.length)];
    
    // Mock task assignment
    setTimeout(() => {
      setMood('busy');
      playSound('notification');
      
      // Reset mood after action
      setTimeout(() => setMood('active'), 2000);
    }, 500);
  };

  const handleTriggerActionWithMood = () => {
    onTriggerAction(agent?.id);
    setMood('working');
    playSound('click');
    
    setTimeout(() => setMood('satisfied'), 1500);
    setTimeout(() => setMood('active'), 4000);
  };

  const getStatusColor = (status) => {
    if (isPaused) return 'bg-gray-400';
    
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'processing': return 'bg-yellow-500 animate-pulse';
      case 'idle': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getAvatarGlow = () => {
    if (isPaused) return '';
    if (mood === 'working' || mood === 'learning') return 'ring-4 ring-blue-300 ring-opacity-50';
    if (mood === 'satisfied') return 'ring-4 ring-green-300 ring-opacity-50';
    if (agent?.status === 'active') return 'ring-2 ring-green-300 ring-opacity-30';
    return '';
  };

  const getMoodEmoji = () => {
    switch (mood) {
      case 'working': return '⚡';
      case 'learning': return '🧠';
      case 'satisfied': return '✨';
      case 'busy': return '🔥';
      default: return '';
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ 
          y: -4, 
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          borderColor: "rgb(59 130 246)"
        }}
        className={`bg-white rounded-xl border-2 border-gray-200 p-6 cursor-pointer transition-all duration-300 ${
          isHovered ? 'transform rotate-1' : ''
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onCardClick(agent?.id)}
      >
        {/* Agent Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <motion.div
              key={animationKey}
              className={`relative p-3 rounded-xl ${agent?.color} ${getAvatarGlow()} transition-all duration-300`}
              onDoubleClick={handleAvatarDoubleClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={mood === 'learning' ? { rotate: 360 } : {}}
              transition={{ 
                rotate: { duration: 2, repeat: isTraining ? Infinity : 0 },
                scale: { duration: 0.2 }
              }}
            >
              <Icon name={agent?.icon} size={24} className="text-white" />
              {getMoodEmoji() && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 text-lg"
                >
                  {getMoodEmoji()}
                </motion.div>
              )}
            </motion.div>
            
            <div>
              <h3 className="font-semibold text-gray-900">{agent?.name}</h3>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(agent?.status)}`}></div>
                <span className="text-sm text-gray-500 capitalize">
                  {isPaused ? 'Paused' : mood === 'learning' ? 'Learning' : agent?.status}
                </span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{agent?.efficiency}%</div>
            <div className="text-xs text-gray-500">Efficiency</div>
          </div>
        </div>

        {/* Role Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{agent?.role}</p>

        {/* Training Progress */}
        {isTraining && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-4 p-3 bg-blue-50 rounded-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-700">Learning Progress</span>
              <span className="text-sm text-blue-600">{Math.round(trainingProgress)}%</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <motion.div
                className="bg-blue-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${trainingProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-xs text-blue-600 mt-1">
              Analyzing patterns and optimizing algorithms...
            </p>
          </motion.div>
        )}

        {/* Performance Chart */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Recent Performance</span>
            <span className="text-xs text-gray-500">Last 8 periods</span>
          </div>
          
          <div className="h-16 bg-gray-50 rounded-lg p-2">
            <div className="h-full flex items-end justify-between space-x-1">
              {agent?.performanceData?.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${(value / 100) * 100}%` }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-sm min-h-1"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e?.stopPropagation();
              handleTriggerActionWithMood();
            }}
            iconName="Zap"
            iconPosition="left"
            className="text-xs"
          >
            Trigger Action
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e?.stopPropagation();
              setShowChat(true);
            }}
            iconName="MessageSquare"
            iconPosition="left"
            className="text-xs"
          >
            Chat
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e?.stopPropagation();
              handleAssignTask();
            }}
            iconName="UserPlus"
            iconPosition="left"
            className="text-xs"
          >
            Assign Task
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e?.stopPropagation();
              handleTraining();
            }}
            disabled={isTraining}
            iconName="Brain"
            iconPosition="left"
            className="text-xs"
          >
            {isTraining ? 'Learning...' : 'Train'}
          </Button>
        </div>

        {/* Additional Actions */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e?.stopPropagation();
              handlePauseResume();
            }}
            iconName={isPaused ? 'Play' : 'Pause'}
            iconPosition="left"
            className="text-xs"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
          
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <Icon name="Clock" size={12} />
            <span>{agent?.currentTasks || 0} active tasks</span>
          </div>
        </div>

        {/* Live Feed */}
        <AgentLiveFeed 
          agentName={agent?.name}
          agentIcon={agent?.icon}
          agentColor={agent?.color}
        />

        {/* Last Activity */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Activity" size={12} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs text-gray-600">{agent?.lastActivity}</p>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Chat Modal */}
      <AgentChatModal
        isOpen={showChat}
        onClose={() => setShowChat(false)}
        agent={agent}
      />
    </>
  );
};

export default AgentCard;