import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ActionFeedback = ({ feedback, onClose }) => {
  if (!feedback) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="bg-card border border-border rounded-xl p-6 max-w-md w-full shadow-elevation-3"
          onClick={(e) => e?.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="CheckCircle" size={20} className="text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Action Triggered</h3>
                <p className="text-sm text-muted-foreground">Agent: {feedback?.agentName}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
            >
              <Icon name="X" size={16} />
            </button>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium text-foreground mb-1">Action Performed</p>
              <p className="text-sm text-muted-foreground">{feedback?.action}</p>
            </div>

            <div className="p-3 bg-accent/10 rounded-lg">
              <p className="text-sm font-medium text-foreground mb-1">Impact</p>
              <p className="text-sm text-muted-foreground">{feedback?.impact}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Timestamp: {feedback?.timestamp}</span>
              <span className="flex items-center space-x-1">
                <Icon name="Clock" size={12} />
                <span>Just now</span>
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ActionFeedback;