import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import FreshDashboard from './components/dashboard/FreshDashboard';
import DashboardFormPage from './pages/DashboardFormPage';
import { DataProvider } from './context/DataContext';

const AppContent = () => {
  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#000000', display: 'flex', flexDirection: 'column' }}>
      <Routes>
        {/* Authentic Instagram Live Dashboard - Clean UI without form */}
        <Route path="/" element={<FreshDashboard />} />
        <Route path="/dashboard" element={<FreshDashboard />} />
        <Route path="/insights" element={<FreshDashboard />} />
        <Route path="/insights/:tab" element={<FreshDashboard />} />
        
        {/* Dedicated Separate Form Management Page */}
        <Route path="/form" element={<DashboardFormPage />} />
        <Route path="/data-entry" element={<DashboardFormPage />} />
        <Route path="/edit" element={<DashboardFormPage />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <DataProvider>
      <Router>
        <AppContent />
      </Router>
    </DataProvider>
  );
}

export default App;
