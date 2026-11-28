import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopNavBar from './TopNavBar';
import TabsBar from './TabsBar';
import TimePeriodModal from './TimePeriodModal';
import HomeTab from './HomeTab';
import PerformanceTab from './PerformanceTab';
import ContentTab from './ContentTab';
import AudienceTab from './AudienceTab';
import DashboardFormPage from '../../pages/DashboardFormPage';
import { useData } from '../../context/DataContext';

const FreshDashboard = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [timePeriod, setTimePeriod] = useState('7d'); // Default to 7 days as requested by user!
  const [isTimeModalOpen, setIsTimeModalOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Consume data from global DataContext (populated & updated via form)
  const { periodsData } = useData();

  // Get data based on selected time period (7d, 30d, etc.)
  const currentData = periodsData[timePeriod] || periodsData['7d'] || periodsData['30d'];

  // If form is opened from the top share button, render form directly on same URL
  if (isFormOpen) {
    return <DashboardFormPage onClose={() => setIsFormOpen(false)} />;
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
    }}>
      {/* Phone Responsive Dashboard Container (max-width 430px) */}
      <div style={{
        width: '100%',
        maxWidth: '430px',
        margin: '0 auto',
        backgroundColor: '#000000',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Navigation Bar - Click Share button to open Form editor on same URL */}
        <TopNavBar
          title="Your dashboard"
          onShareClick={() => setIsFormOpen(true)}
        />

        {/* Sticky Tabs Bar: Home | Performance | Content | Audience */}
        <TabsBar activeTab={activeTab} onSelectTab={setActiveTab} />

        {/* Tab Views with Smooth Slide-Fade Animation */}
        <div style={{ flex: 1, position: 'relative' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {activeTab === 'home' && (
                <HomeTab
                  data={currentData}
                  timePeriod={timePeriod}
                  onOpenTimePeriodModal={() => setIsTimeModalOpen(true)}
                  onSelectPeriod={setTimePeriod}
                  onNavigateTab={setActiveTab}
                />
              )}

              {activeTab === 'performance' && (
                <PerformanceTab
                  data={currentData}
                  timePeriod={timePeriod}
                  onOpenTimePeriodModal={() => setIsTimeModalOpen(true)}
                  onSelectPeriod={setTimePeriod}
                />
              )}

              {activeTab === 'content' && (
                <ContentTab
                  data={currentData}
                  timePeriod={timePeriod}
                  onOpenTimePeriodModal={() => setIsTimeModalOpen(true)}
                />
              )}

              {activeTab === 'audience' && (
                <AudienceTab
                  data={currentData}
                  timePeriod={timePeriod}
                  onOpenTimePeriodModal={() => setIsTimeModalOpen(true)}
                  onSelectPeriod={setTimePeriod}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Downside Gap (Clean empty gap matching reference UI) */}
        <div style={{
          width: '100%',
          height: '60px',
          backgroundColor: '#000000',
        }} />
      </div>

      {/* Time Period Dropdown Modal */}
      <TimePeriodModal
        isOpen={isTimeModalOpen}
        onClose={() => setIsTimeModalOpen(false)}
        selectedPeriod={timePeriod}
        onSelectPeriod={setTimePeriod}
      />
    </div>
  );
};

export default FreshDashboard;
