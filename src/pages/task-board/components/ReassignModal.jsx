import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ReassignModal = ({ isOpen, onClose, onReassign, teamMembers, currentAssignee }) => {
  const [selectedMember, setSelectedMember] = useState('');
  const [reason, setReason] = useState('');

  const handleReassign = () => {
    if (selectedMember && selectedMember !== currentAssignee?.id) {
      onReassign(selectedMember, reason);
      setSelectedMember('');
      setReason('');
      onClose();
    }
  };

  const memberOptions = teamMembers?.filter(member => member?.id !== currentAssignee?.id)?.map(member => ({
      value: member?.id,
      label: member?.name,
      description: `${member?.role} • ${member?.workload}% workload`
    }));

  const reasonOptions = [
    { value: 'workload', label: 'Workload balancing' },
    { value: 'expertise', label: 'Better expertise match' },
    { value: 'availability', label: 'Availability conflict' },
    { value: 'priority', label: 'Priority adjustment' },
    { value: 'other', label: 'Other reason' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="relative bg-white rounded-xl shadow-2xl w-full max-w-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-blue-100">
                  <Icon name="UserPlus" size={20} className="text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Reassign Task</h2>
                  <p className="text-sm text-gray-500">Transfer task to another team member</p>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Current Assignee */}
              {currentAssignee && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Current Assignee</label>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src={currentAssignee?.avatar}
                        alt={currentAssignee?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{currentAssignee?.name}</p>
                      <p className="text-sm text-gray-500">{currentAssignee?.role}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* New Assignee */}
              <div>
                <Select
                  label="Reassign to"
                  placeholder="Select team member"
                  options={memberOptions}
                  value={selectedMember}
                  onChange={setSelectedMember}
                  searchable
                  required
                />
              </div>

              {/* Reason */}
              <div>
                <Select
                  label="Reason for reassignment"
                  placeholder="Select reason"
                  options={reasonOptions}
                  value={reason}
                  onChange={setReason}
                  required
                />
              </div>

              {/* Team Member Preview */}
              {selectedMember && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src={teamMembers?.find(m => m?.id === selectedMember)?.avatar}
                        alt={teamMembers?.find(m => m?.id === selectedMember)?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {teamMembers?.find(m => m?.id === selectedMember)?.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {teamMembers?.find(m => m?.id === selectedMember)?.role}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={12} className="text-gray-500" />
                          <span className="text-xs text-gray-500">
                            {teamMembers?.find(m => m?.id === selectedMember)?.workload}% workload
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className={`w-2 h-2 rounded-full ${
                            teamMembers?.find(m => m?.id === selectedMember)?.status === 'available' ?'bg-green-500' :'bg-yellow-500'
                          }`} />
                          <span className="text-xs text-gray-500 capitalize">
                            {teamMembers?.find(m => m?.id === selectedMember)?.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
              <Button
                variant="outline"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleReassign}
                disabled={!selectedMember || !reason}
                iconName="UserPlus"
                iconPosition="left"
              >
                Reassign Task
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ReassignModal;