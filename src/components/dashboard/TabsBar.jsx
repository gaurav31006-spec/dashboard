import React from 'react';
import { motion } from 'framer-motion';

const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'performance', label: 'Performance' },
  { id: 'content', label: 'Content' },
  { id: 'audience', label: 'Audience' },
];

const TabsBar = ({ activeTab, onSelectTab }) => {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#000000',
      borderBottom: '1px solid #1a1a1c',
      display: 'flex',
      position: 'sticky',
      top: 0,
      zIndex: 30,
    }}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            style={{
              flex: 1,
              padding: '12px 4px 14px',
              backgroundColor: 'transparent',
              border: 'none',
              color: isActive ? '#ffffff' : '#8e8e93',
              fontSize: '14.5px',
              fontWeight: isActive ? '600' : '400',
              cursor: 'pointer',
              position: 'relative',
              textAlign: 'center',
              letterSpacing: '-0.1px',
              transition: 'color 0.15s ease',
            }}
          >
            {tab.label}
            {isActive && (
              <motion.div
                layoutId="active-dashboard-tab"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  backgroundColor: '#ffffff',
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default TabsBar;
