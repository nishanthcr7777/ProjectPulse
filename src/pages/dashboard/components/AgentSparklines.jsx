import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const AgentSparklines = () => {
  const [agentData, setAgentData] = useState([
    {
      id: 'alpha',
      name: 'Agent Alpha',
      status: 'active',
      efficiency: 94,
      data: [
        { time: 1, value: 85 },
        { time: 2, value: 88 },
        { time: 3, value: 92 },
        { time: 4, value: 89 },
        { time: 5, value: 94 }
      ]
    },
    {
      id: 'beta',
      name: 'Agent Beta',
      status: 'active',
      efficiency: 87,
      data: [
        { time: 1, value: 78 },
        { time: 2, value: 82 },
        { time: 3, value: 85 },
        { time: 4, value: 84 },
        { time: 5, value: 87 }
      ]
    },
    {
      id: 'gamma',
      name: 'Agent Gamma',
      status: 'idle',
      efficiency: 91,
      data: [
        { time: 1, value: 88 },
        { time: 2, value: 90 },
        { time: 3, value: 87 },
        { time: 4, value: 93 },
        { time: 5, value: 91 }
      ]
    },
    {
      id: 'delta',
      name: 'Agent Delta',
      status: 'active',
      efficiency: 89,
      data: [
        { time: 1, value: 82 },
        { time: 2, value: 86 },
        { time: 3, value: 88 },
        { time: 4, value: 87 },
        { time: 5, value: 89 }
      ]
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAgentData(prevData => 
        prevData?.map(agent => {
          const newValue = Math.max(70, Math.min(100, 
            agent?.data?.[agent?.data?.length - 1]?.value + (Math.random() - 0.5) * 10
          ));
          
          const newDataPoint = {
            time: agent?.data?.[agent?.data?.length - 1]?.time + 1,
            value: Math.round(newValue)
          };

          return {
            ...agent,
            efficiency: Math.round(newValue),
            data: [...agent?.data?.slice(1), newDataPoint]
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'idle': return 'text-warning';
      case 'offline': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'Activity';
      case 'idle': return 'Clock';
      case 'offline': return 'WifiOff';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Agent Performance</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">Real-time</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agentData?.map((agent) => (
          <div key={agent?.id} className="p-4 border border-border rounded-lg hover:shadow-elevation-1 transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Icon name="Bot" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">{agent?.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={getStatusIcon(agent?.status)} 
                  size={12} 
                  className={getStatusColor(agent?.status)} 
                />
                <span className={`text-xs capitalize ${getStatusColor(agent?.status)}`}>
                  {agent?.status}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Efficiency</span>
              <span className="text-sm font-semibold text-foreground">{agent?.efficiency}%</span>
            </div>

            <div className="h-12 mb-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={agent?.data}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 3, fill: '#3B82F6' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full bg-muted rounded-full h-1.5">
              <div
                className="bg-primary h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${agent?.efficiency}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentSparklines;