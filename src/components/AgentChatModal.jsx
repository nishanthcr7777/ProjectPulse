import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './AppIcon';
import Button from './ui/Button';
import useSound from '../hooks/useSound';

const AgentChatModal = ({ isOpen, onClose, agent }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { playSound } = useSound();

  // Predefined responses for different agents
  const agentResponses = {
    'TaskMaster AI': [
      "I've analyzed your current task distribution and identified 3 optimization opportunities.",
      "Based on team velocity, I recommend reassigning the backend tasks to balance workload.",
      "Your sprint is 85% complete. I can help prioritize remaining items for maximum impact.",
      "I notice a potential bottleneck in the review process. Would you like me to suggest alternatives?",
      "Current task completion rate is excellent! I\'ve prepared some efficiency improvements."
    ],
    'RiskGuard AI': [
      "I\'ve detected a medium-risk dependency that could affect your timeline by 2 days.",
      "Your project health score is 78/100. The main concern is resource allocation in week 3.",
      "I recommend addressing the API integration risk before it becomes critical.",
      "Based on historical data, similar projects faced delays at this stage. I have mitigation strategies.",
      "Risk assessment complete: 2 high-priority items need immediate attention."
    ],
    'CodeReview AI': [
      "I\'ve reviewed your latest commits and found 95% code quality compliance.",
      "There are 3 minor security improvements I can help implement automatically.",
      "Your test coverage is excellent at 87%. I suggest focusing on edge case testing.",
      "I noticed some performance optimization opportunities in the data layer.",
      "Code review complete: Ready for deployment with 2 minor suggestions."
    ],
    'TeamSync AI': [
      "I\'ve scheduled your team meeting for tomorrow at 10 AM based on everyone\'s availability.",
      "There\'s a scheduling conflict between Sarah and Marcus. I have 3 alternative solutions.",
      "Team productivity is up 15% this week! I've identified the key contributing factors.",
      "I can help facilitate the next retrospective with data-driven insights.",
      "Communication efficiency has improved. I recommend maintaining current meeting cadence."
    ],
    'DataFlow AI': [
      "Database performance is optimal. I\'ve implemented automatic scaling triggers.",
      "API response times improved by 23% after my latest optimizations.",
      "I've identified 5 queries that could benefit from indexing improvements.",
      "Your data pipeline is processing 1.2M records/hour with 99.9% accuracy.",
      "I recommend a backup strategy update based on your current data growth rate."
    ],
    'QualityCheck AI': [
      "Test suite execution complete: 847 tests passed, 0 failures, 3 warnings addressed.",
      "I\'ve automated 15 additional test scenarios based on recent user behavior patterns.",
      "Quality metrics show 96% user satisfaction. I have suggestions for the remaining 4%.",
      "Performance testing revealed no regressions. Your app is ready for production.",
      "I found 2 accessibility improvements that will enhance user experience significantly."
    ]
  };

  const suggestions = [
    "What\'s the current project status?",
    "How can I improve team efficiency?",
    "Show me the risk analysis",
    "What are your recommendations?",
    "Help me prioritize tasks"
  ];

  useEffect(() => {
    if (isOpen && agent) {
      // Initialize with a welcome message
      setMessages([
        {
          id: 1,
          type: 'agent',
          content: `Hello! I'm ${agent?.name}. How can I assist you with your project today?`,
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen, agent]);

  useEffect(() => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (content = inputValue) => {
    if (!content?.trim()) return;

    playSound('click');

    // Add user message
    const userMessage = {
      id: messages?.length + 1,
      type: 'user',
      content: content?.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate agent response
    setTimeout(() => {
      const responses = agentResponses?.[agent?.name] || agentResponses?.['TaskMaster AI'];
      const randomResponse = responses?.[Math.floor(Math.random() * responses?.length)];
      
      const agentMessage = {
        id: messages?.length + 2,
        type: 'agent',
        content: randomResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);
      playSound('notification');
    }, 1500 + Math.random() * 1000);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  if (!isOpen || !agent) return null;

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
          className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col"
          onClick={(e) => e?.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${agent?.color || 'bg-blue-100'}`}>
                <Icon name={agent?.icon || 'Bot'} size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{agent?.name}</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-600">Online</span>
                </div>
              </div>
            </div>
            
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages?.map((message) => (
              <motion.div
                key={message?.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message?.type === 'user' ?'bg-blue-500 text-white' :'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message?.content}</p>
                  <p className={`text-xs mt-1 ${
                    message?.type === 'user' ? 'text-blue-200' : 'text-gray-500'
                  }`}>
                    {message?.timestamp?.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
            
            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-gray-100 px-4 py-2 rounded-lg max-w-xs">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {messages?.length <= 1 && (
            <div className="px-4 py-2 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-2">Quick suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions?.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e?.target?.value)}
                onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isTyping}
              />
              <Button
                onClick={() => handleSendMessage()}
                disabled={!inputValue?.trim() || isTyping}
                size="icon"
              >
                <Icon name="Send" size={16} />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AgentChatModal;