// src/context/DataContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { dashboardDataByPeriod as initialPeriodsData, contentReelsList as initialReelsList, audienceDemographics as initialDemographics } from '../data/instagramDashboardData';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const STORAGE_KEY = 'insta_dashboard_custom_data_v6';

export const DataProvider = ({ children }) => {
  // Load saved data from localStorage or fallback to initial video-accurate defaults
  const [dataState, setDataState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load from localStorage', e);
    }
    return {
      periodsData: initialPeriodsData,
      reelsList: initialReelsList,
      demographics: initialDemographics,
    };
  });

  // Save to localStorage whenever dataState changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataState));
    } catch (e) {
      console.warn('Failed to save to localStorage', e);
    }
  }, [dataState]);

  // Update specific period data (e.g. '7d' or '30d')
  const updatePeriodData = (periodId, updates) => {
    setDataState((prev) => {
      const existing = prev.periodsData[periodId] || prev.periodsData['30d'];
      const updatedPeriod = {
        ...existing,
        ...updates,
        summary: {
          ...existing.summary,
          ...(updates.summary || {}),
        },
      };

      // Recalculate performance cards & views chart if views changed
      if (updates.summary && updates.summary.views) {
        const rawViews = parseInt(String(updates.summary.views).replace(/,/g, ''), 10) || 612715;
        const peakVal = Math.round(rawViews * 0.25); // peak is ~25% of total views
        const midVal = Math.round(peakVal / 2);

        const formatTick = (val) => {
          if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
          if (val >= 1000) return (val / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
          return String(val);
        };

        updatedPeriod.viewsChart = {
          ...existing.viewsChart,
          maxTick: formatTick(peakVal),
          midTick: formatTick(midVal),
          minTick: '0',
          points: periodId === '7d' ? [
            { date: 'Nov 23', val: Math.round(rawViews * 0.104), label: formatTick(rawViews * 0.104) },
            { date: 'Nov 24', val: Math.round(rawViews * 0.114), label: formatTick(rawViews * 0.114) },
            { date: 'Nov 25', val: Math.round(rawViews * 0.127), label: formatTick(rawViews * 0.127) },
            { date: 'Nov 26', val: Math.round(rawViews * 0.157), label: formatTick(rawViews * 0.157) },
            { date: 'Nov 27', val: Math.round(rawViews * 0.171), label: formatTick(rawViews * 0.171) },
            { date: 'Nov 28', val: Math.round(rawViews * 0.185), label: formatTick(rawViews * 0.185) },
            { date: 'Nov 29', val: Math.round(rawViews * 0.142), label: formatTick(rawViews * 0.142) },
          ] : [
            { date: 'Oct 31', val: Math.round(rawViews * 0.011) },
            { date: 'Nov 02', val: Math.round(rawViews * 0.013) },
            { date: 'Nov 04', val: Math.round(rawViews * 0.016) },
            { date: 'Nov 06', val: Math.round(rawViews * 0.015) },
            { date: 'Nov 08', val: Math.round(rawViews * 0.020) },
            { date: 'Nov 10', val: Math.round(rawViews * 0.023) },
            { date: 'Nov 12', val: Math.round(rawViews * 0.021) },
            { date: 'Nov 14', val: Math.round(rawViews * 0.026) },
            { date: 'Nov 16', val: Math.round(rawViews * 0.032) },
            { date: 'Nov 18', val: Math.round(rawViews * 0.038) },
            { date: 'Nov 20', val: Math.round(rawViews * 0.035) },
            { date: 'Nov 22', val: Math.round(rawViews * 0.045) },
            { date: 'Nov 24', val: Math.round(rawViews * 0.055) },
            { date: 'Nov 26', val: Math.round(rawViews * 0.076) },
            { date: 'Nov 27', val: Math.round(rawViews * 0.098) },
            { date: 'Nov 28', val: Math.round(rawViews * 0.118) },
            { date: 'Nov 29', val: Math.round(rawViews * 0.103) },
          ]
        };
      }

      return {
        ...prev,
        periodsData: {
          ...prev.periodsData,
          [periodId]: updatedPeriod,
        },
      };
    });
  };

  // Update reels list
  const updateReelsList = (newList) => {
    setDataState((prev) => ({
      ...prev,
      reelsList: newList,
    }));
  };

  // Add a new reel
  const addReel = (newReel) => {
    setDataState((prev) => ({
      ...prev,
      reelsList: [newReel, ...prev.reelsList],
    }));
  };

  // Update demographics
  const updateDemographics = (newDemographics) => {
    setDataState((prev) => ({
      ...prev,
      demographics: {
        ...prev.demographics,
        ...newDemographics,
      },
    }));
  };

  // Reset to initial accurate data
  const resetToDefault = () => {
    setDataState({
      periodsData: initialPeriodsData,
      reelsList: initialReelsList,
      demographics: initialDemographics,
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <DataContext.Provider
      value={{
        periodsData: dataState.periodsData,
        reelsList: dataState.reelsList,
        demographics: dataState.demographics,
        updatePeriodData,
        updateReelsList,
        addReel,
        updateDemographics,
        resetToDefault,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
