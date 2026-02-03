import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import JobsPage from './pages/JobsPage';
import MyApplicationsPage from './pages/MyApplicationsPage';
import CopilotPage from './pages/CopilotPage';
import DashboardsPage from './pages/DashboardsPage';
import MentorshipPage from './pages/MentorshipPage';
import InterviewPage from './pages/InterviewPage';
import LearningPage from './pages/LearningPage';
import { applications as mockApplications } from './mockData';
import { Application } from './types';
import { loadApplications, saveApplications } from './storage';

function App() {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    const stored = loadApplications();
    if (stored && stored.length > 0) {
      setApplications(stored);
    } else {
      setApplications(mockApplications);
      saveApplications(mockApplications);
    }
  }, []);

  useEffect(() => {
    if (applications.length > 0) {
      saveApplications(applications);
    }
  }, [applications]);

  const updateApplication = (updatedApp: Application) => {
    setApplications(prev => 
      prev.map(app => app.id === updatedApp.id ? updatedApp : app)
    );
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/jobs" replace />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="my-applications" element={
            <MyApplicationsPage applications={applications} />
          } />
          <Route path="copilot/:applicationId" element={
            <CopilotPage 
              applications={applications} 
              updateApplication={updateApplication}
            />
          } />
          <Route path="dashboards" element={
            <DashboardsPage applications={applications} />
          } />
          <Route path="mentorship" element={<MentorshipPage />} />
          <Route path="interview" element={<InterviewPage />} />
          <Route path="learning" element={<LearningPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
