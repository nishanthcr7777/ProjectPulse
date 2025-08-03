import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportModal = ({ isOpen, onClose }) => {
  const [exportOptions, setExportOptions] = useState({
    decisions: true,
    metrics: true,
    charts: true,
    timeline: false,
    risks: true
  });
  const [reportName, setReportName] = useState('Project Insights Report');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsExporting(false);
    onClose();
    
    // Show success toast (would be implemented with toast system)
    console.log('Export completed successfully');
  };

  const handleOptionChange = (option, checked) => {
    setExportOptions(prev => ({
      ...prev,
      [option]: checked
    }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-card border border-border rounded-lg shadow-elevation-3 w-full max-w-md mx-4"
        >
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Export Report</h2>
              <p className="text-sm text-muted-foreground">
                Generate PDF report with selected insights
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="w-8 h-8"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <Input
                label="Report Name"
                value={reportName}
                onChange={(e) => setReportName(e?.target?.value)}
                placeholder="Enter report name"
              />
            </div>

            <div>
              <h3 className="font-medium text-foreground mb-3">Include Sections</h3>
              <div className="space-y-3">
                <Checkbox
                  label="AI Decisions Analysis"
                  checked={exportOptions?.decisions}
                  onChange={(e) => handleOptionChange('decisions', e?.target?.checked)}
                />
                <Checkbox
                  label="Key Performance Metrics"
                  checked={exportOptions?.metrics}
                  onChange={(e) => handleOptionChange('metrics', e?.target?.checked)}
                />
                <Checkbox
                  label="Project Health Charts"
                  checked={exportOptions?.charts}
                  onChange={(e) => handleOptionChange('charts', e?.target?.checked)}
                />
                <Checkbox
                  label="Predictive Timeline"
                  checked={exportOptions?.timeline}
                  onChange={(e) => handleOptionChange('timeline', e?.target?.checked)}
                />
                <Checkbox
                  label="Risk Assessment"
                  checked={exportOptions?.risks}
                  onChange={(e) => handleOptionChange('risks', e?.target?.checked)}
                />
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="FileText" size={16} className="text-accent" />
                <span className="text-sm font-medium text-foreground">Export Details</span>
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>• Format: PDF with interactive elements</p>
                <p>• Size: Estimated 2-4 MB</p>
                <p>• Generated: {new Date()?.toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isExporting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              loading={isExporting}
              iconName="Download"
              iconPosition="left"
            >
              {isExporting ? 'Generating...' : 'Export PDF'}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ExportModal;