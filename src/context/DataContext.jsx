// src/context/DataContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { dashboardDataByPeriod as initialPeriodsData, contentReelsList as initialReelsList, audienceDemographics as initialDemographics } from '../data/instagramDashboardData';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const parseViewsInput = (val) => {
  if (!val) return 0;
  const str = String(val).trim().toLowerCase();
  if (str.endsWith('m')) {
    const num = parseFloat(str.replace('m', ''));
    return isNaN(num) ? 0 : Math.round(num * 1000000);
  }
  if (str.endsWith('k')) {
    const num = parseFloat(str.replace('k', ''));
    return isNaN(num) ? 0 : Math.round(num * 1000);
  }
  const clean = str.replace(/,/g, '');
  return parseInt(clean, 10) || 0;
};

export const getCleanCeilingTick = (val) => {
  if (!val || isNaN(val) || val <= 0) return 1000;
  
  if (val >= 1000000) {
    const step = 500000;
    return Math.ceil(val / step) * step;
  }
  
  if (val >= 200000) {
    // Round up to next milestone (e.g. 560K -> 600K, 696K -> 700K, 420K -> 500K)
    const step = val >= 500000 ? 100000 : 50000;
    return Math.ceil(val / step) * step;
  }
  
  if (val >= 50000) {
    const step = 20000;
    return Math.ceil(val / step) * step;
  }
  
  if (val >= 10000) {
    const step = 5000;
    return Math.ceil(val / step) * step;
  }
  
  if (val >= 1000) {
    const step = 1000;
    return Math.ceil(val / step) * step;
  }
  
  return Math.ceil(val / 100) * 100;
};

const STORAGE_KEY = 'insta_dashboard_custom_data_v11';

export const DataProvider = ({ children }) => {
  // Load saved data from localStorage or fallback to fresh initial defaults
  const [dataState, setDataState] = useState(() => {
    try {
      // Purge all old cache keys
      Object.keys(localStorage).forEach((key) => {
        if (key && key.startsWith('insta_dashboard_custom_data_') && key !== STORAGE_KEY) {
          localStorage.removeItem(key);
        }
      });

      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed) {
          // If saved reels have obsolete 0 shares on reel 1, force fresh initialReelsList
          if (!parsed.reelsList || !parsed.reelsList[0] || !parsed.reelsList[0].shares) {
            parsed.reelsList = initialReelsList;
          }
          return parsed;
        }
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
        const rawViews = parseViewsInput(updates.summary.views) || 564009;
        const upperLimit = getCleanCeilingTick(rawViews);
        const midVal = Math.round(upperLimit / 2);

        const formatTick = (val) => {
          if (val >= 1000000) return (val / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
          if (val >= 1000) return (val / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
          return String(val);
        };

        updatedPeriod.viewsChart = {
          ...existing.viewsChart,
          maxTick: formatTick(upperLimit),
          midTick: formatTick(midVal),
          minTick: '0',
          points: periodId === '7d' ? [
            { date: 'Nov 23', val: Math.round(rawViews * 0.45), label: formatTick(rawViews * 0.45) },
            { date: 'Nov 24', val: Math.round(rawViews * 0.52), label: formatTick(rawViews * 0.52) },
            { date: 'Nov 25', val: Math.round(rawViews * 0.61), label: formatTick(rawViews * 0.61) },
            { date: 'Nov 26', val: Math.round(rawViews * 0.74), label: formatTick(rawViews * 0.74) },
            { date: 'Nov 27', val: Math.round(rawViews * 0.82), label: formatTick(rawViews * 0.82) },
            { date: 'Nov 28', val: Math.round(rawViews * 0.95), label: formatTick(rawViews * 0.95) },
            { date: 'Nov 29', val: Math.round(rawViews * 0.76), label: formatTick(rawViews * 0.76) },
          ] : [
            { date: 'Oct 31', val: Math.round(rawViews * 0.08) },
            { date: 'Nov 04', val: Math.round(rawViews * 0.12) },
            { date: 'Nov 08', val: Math.round(rawViews * 0.18) },
            { date: 'Nov 12', val: Math.round(rawViews * 0.25) },
            { date: 'Nov 16', val: Math.round(rawViews * 0.38) },
            { date: 'Nov 20', val: Math.round(rawViews * 0.52) },
            { date: 'Nov 24', val: Math.round(rawViews * 0.72) },
            { date: 'Nov 27', val: Math.round(rawViews * 0.88) },
            { date: 'Nov 28', val: Math.round(rawViews * 0.96) },
            { date: 'Nov 29', val: Math.round(rawViews * 0.82) },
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
