import React from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const TeamFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  onAddMember,
  totalMembers,
  activeFilters 
}) => {
  const availabilityOptions = [
    { value: 'all', label: 'All Availability' },
    { value: 'available', label: 'Available' },
    { value: 'busy', label: 'Busy' },
    { value: 'overloaded', label: 'Overloaded' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'design', label: 'Design' },
    { value: 'product', label: 'Product' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'operations', label: 'Operations' }
  ];

  const skillOptions = [
    { value: 'all', label: 'All Skills' },
    { value: 'react', label: 'React' },
    { value: 'nodejs', label: 'Node.js' },
    { value: 'python', label: 'Python' },
    { value: 'design', label: 'Design' },
    { value: 'management', label: 'Management' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'workload-asc', label: 'Workload (Low to High)' },
    { value: 'workload-desc', label: 'Workload (High to Low)' },
    { value: 'completion-desc', label: 'Completion Rate (High to Low)' },
    { value: 'tasks-desc', label: 'Active Tasks (Most to Least)' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Team Overview</h2>
          <p className="text-sm text-muted-foreground">
            {totalMembers} team members • {activeFilters} active filters
          </p>
        </div>
        
        <Button
          onClick={onAddMember}
          iconName="Plus"
          iconPosition="left"
          className="bg-primary hover:bg-primary/90"
        >
          Add Member
        </Button>
      </div>
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="lg:col-span-2">
          <Input
            type="search"
            placeholder="Search team members..."
            value={filters?.search}
            onChange={(e) => onFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Availability Filter */}
        <Select
          placeholder="Availability"
          options={availabilityOptions}
          value={filters?.availability}
          onChange={(value) => onFilterChange('availability', value)}
        />

        {/* Department Filter */}
        <Select
          placeholder="Department"
          options={departmentOptions}
          value={filters?.department}
          onChange={(value) => onFilterChange('department', value)}
        />

        {/* Sort */}
        <Select
          placeholder="Sort by"
          options={sortOptions}
          value={filters?.sort}
          onChange={(value) => onFilterChange('sort', value)}
        />
      </div>
      {/* Quick Filters */}
      <div className="flex items-center space-x-2 mt-4">
        <span className="text-sm text-muted-foreground">Quick filters:</span>
        
        <Button
          variant={filters?.availability === 'available' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('availability', 
            filters?.availability === 'available' ? 'all' : 'available'
          )}
          iconName="CheckCircle"
          iconSize={14}
        >
          Available
        </Button>
        
        <Button
          variant={filters?.department === 'engineering' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('department', 
            filters?.department === 'engineering' ? 'all' : 'engineering'
          )}
          iconName="Code"
          iconSize={14}
        >
          Engineering
        </Button>
        
        <Button
          variant={filters?.skill === 'react' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('skill', 
            filters?.skill === 'react' ? 'all' : 'react'
          )}
          iconName="Zap"
          iconSize={14}
        >
          React
        </Button>

        {activeFilters > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconSize={14}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear All
          </Button>
        )}
      </div>
    </div>
  );
};

export default TeamFilters;