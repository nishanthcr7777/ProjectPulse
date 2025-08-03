import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import InsightsAnalyticsPage from './pages/insights-analytics';
import AgentDetail from './pages/agent-detail';
import TaskBoard from './pages/task-board';
import Dashboard from './pages/dashboard';
import AgentsOverview from './pages/agents-overview';
import TeamManagement from './pages/team-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AgentDetail />} />
        <Route path="/insights-analytics" element={<InsightsAnalyticsPage />} />
        <Route path="/agent-detail" element={<AgentDetail />} />
        <Route path="/task-board" element={<TaskBoard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/agents-overview" element={<AgentsOverview />} />
        <Route path="/team-management" element={<TeamManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
