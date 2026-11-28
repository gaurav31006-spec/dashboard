import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Info } from 'lucide-react';
import { useData } from '../../context/DataContext';

const AudienceTab = ({ data, timePeriod, onOpenTimePeriodModal, onSelectPeriod }) => {
  const [selectedCardId, setSelectedCardId] = useState('followers');
  const [locationType, setLocationType] = useState('Countries');
  const [selectedDay, setSelectedDay] = useState('Su');

  const { demographics } = useData();

  const { audienceCards, followerGrowthChart } = data;
  const daysOfWeek = ['Su', 'M', 'Tu', 'W', 'Th', 'F', 'Sa'];

  return (
    <div style={{ padding: '14px 16px 36px' }}>
      {/* Header Row: All content & Date Range */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px',
      }}>
        <div style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.2px' }}>
          All content
        </div>

        <button
          onClick={onOpenTimePeriodModal}
          style={{
            background: 'none',
            border: 'none',
            color: '#a1a1aa',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 0',
          }}
        >
          <span>{data.timePeriodLabel}</span>
          <ChevronDown size={16} />
        </button>
      </div>

      {/* Horizontally Scrollable Metric Cards */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '6px',
        marginBottom: '14px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}>
        {audienceCards.map((card) => {
          const isSelected = selectedCardId === card.id;
          return (
            <div
              key={card.id}
              onClick={() => setSelectedCardId(card.id)}
              style={{
                minWidth: '136px',
                backgroundColor: '#21242a',
                borderRadius: '14px',
                padding: '11px 12px',
                cursor: 'pointer',
                border: isSelected ? '1.8px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.05)',
                transition: 'all 0.15s ease',
                flexShrink: 0,
              }}
            >
              <div style={{ fontSize: '11.5px', color: '#94a3b8', fontWeight: '500', marginBottom: '3px' }}>
                {card.title}
              </div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.3px' }}>
                {card.value}
              </div>
              {card.change && (
                <div style={{ fontSize: '10.5px', color: '#22c55e', fontWeight: '600', marginTop: '2px' }}>
                  {card.change} {card.vs}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Follower Growth Chart (Open Integrated Background) */}
      <div style={{
        padding: '6px 0 12px',
        marginBottom: '16px',
      }}>
        <div style={{ display: 'flex', height: '142px', position: 'relative' }}>
          {/* Y-Axis */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            fontSize: '10px',
            color: '#64748b',
            paddingRight: '10px',
            minWidth: '38px',
            textAlign: 'right',
            fontWeight: '500',
          }}>
            <span>{followerGrowthChart.maxTick}</span>
            <span>{followerGrowthChart.midTick || Math.round(parseInt(String(followerGrowthChart.maxTick).replace(/,/g, ''), 10) / 2)}</span>
            <span>{followerGrowthChart.minTick}</span>
          </div>

          {/* SVG line with animation */}
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', top: '8px', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />
            <div style={{ position: 'absolute', bottom: '10px', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />

            <svg
              viewBox="0 0 300 140"
              preserveAspectRatio="none"
              style={{ width: '100%', height: '100%', overflow: 'visible' }}
            >
              <defs>
                <linearGradient id="followerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d946ef" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#d946ef" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <motion.path
                d={timePeriod === '7d'
                  ? "M 10 126 C 30 125, 50 123, 80 120 C 110 117, 130 108, 160 85 C 190 62, 215 32, 245 14 C 265 18, 275 30, 290 38 L 290 128 L 10 128 Z"
                  : "M 10 126 C 40 126, 80 125, 120 124 C 150 122, 175 116, 200 95 C 225 74, 245 35, 268 14 C 278 18, 284 28, 290 34 L 290 128 L 10 128 Z"
                }
                fill="url(#followerGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />

              <motion.path
                d={timePeriod === '7d'
                  ? "M 10 126 C 30 125, 50 123, 80 120 C 110 117, 130 108, 160 85 C 190 62, 215 32, 245 14 C 265 18, 275 30, 290 38"
                  : "M 10 126 C 40 126, 80 125, 120 124 C 150 122, 175 116, 200 95 C 225 74, 245 35, 268 14 C 278 18, 284 28, 290 34"
                }
                fill="none"
                stroke="#d946ef"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            </svg>
          </div>
        </div>

        {/* X-Axis */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '10.5px',
          color: '#94a3b8',
          marginTop: '8px',
          paddingLeft: '44px',
          paddingRight: '4px',
          fontWeight: '500',
        }}>
          {followerGrowthChart.labels.map(l => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>

      {/* Authentic Instagram Section Divider (Full-Width) */}
      <div style={{
        height: '8px',
        backgroundColor: '#21242a',
        margin: '20px -16px 20px',
      }} />

      {/* Gender Demographics */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Gender
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {(demographics.gender || []).map((g) => (
            <div key={g.label}>
              <div style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500', marginBottom: '6px' }}>
                {g.label}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  flex: 1,
                  height: '6px',
                  backgroundColor: '#272932',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <motion.div
                    style={{
                      height: '100%',
                      backgroundColor: g.color,
                      borderRadius: '9999px'
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${g.percent}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: '600', minWidth: '45px', textAlign: 'right' }}>
                  {g.percent}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Age range */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Age range
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '14px', marginBottom: '14px', fontSize: '12px', color: '#a1a1aa' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ec4899' }} />
            <span>Women</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#d946ef' }} />
            <span>Men</span>
          </div>
        </div>

        {/* Age breakdown bars with animation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {(demographics.ageRange || []).map((item) => (
            <div key={item.range}>
              <div style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500', marginBottom: '6px' }}>
                {item.range}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  flex: 1,
                  height: '6px',
                  backgroundColor: '#272932',
                  borderRadius: '9999px',
                  display: 'flex',
                  overflow: 'hidden'
                }}>
                  {item.women > 0 && (
                    <motion.div
                      style={{
                        height: '100%',
                        backgroundColor: '#ec4899',
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.women}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  )}
                  {item.men > 0 && (
                    <motion.div
                      style={{
                        height: '100%',
                        backgroundColor: '#d946ef',
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.men}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  )}
                </div>
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: '600', minWidth: '45px', textAlign: 'right' }}>
                  {item.total.toFixed(1)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Authentic Instagram Section Divider (Full-Width) */}
      <div style={{
        height: '8px',
        backgroundColor: '#21242a',
        margin: '24px -16px 20px',
      }} />

      {/* Top locations */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Top locations
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>

        {/* Toggle Pills: Countries | Cities */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
          <button
            onClick={() => setLocationType('Countries')}
            style={{
              padding: '6px 18px',
              borderRadius: '9999px',
              backgroundColor: locationType === 'Countries' ? '#ffffff' : '#21242a',
              border: 'none',
              color: locationType === 'Countries' ? '#000000' : '#ffffff',
              fontSize: '13px',
              fontWeight: locationType === 'Countries' ? '700' : '500',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            Countries
          </button>
          <button
            onClick={() => setLocationType('Cities')}
            style={{
              padding: '6px 18px',
              borderRadius: '9999px',
              backgroundColor: locationType === 'Cities' ? '#ffffff' : '#21242a',
              border: 'none',
              color: locationType === 'Cities' ? '#000000' : '#ffffff',
              fontSize: '13px',
              fontWeight: locationType === 'Cities' ? '700' : '500',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            Cities
          </button>
        </div>

        {/* Locations List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {(locationType === 'Countries'
            ? demographics.topLocationsCountries
            : demographics.topLocationsCities
          ).map((loc) => (
            <div key={loc.name}>
              <div style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500', marginBottom: '6px' }}>
                {loc.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  flex: 1,
                  height: '6px',
                  backgroundColor: '#272932',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <motion.div
                    style={{
                      height: '100%',
                      backgroundColor: '#d946ef',
                      borderRadius: '9999px'
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${loc.percent}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: '600', minWidth: '45px', textAlign: 'right' }}>
                  {loc.percent}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top languages */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Top languages
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {demographics.topLanguages.map((lang) => (
            <div key={lang.name}>
              <div style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500', marginBottom: '6px' }}>
                {lang.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  flex: 1,
                  height: '6px',
                  backgroundColor: '#272932',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <motion.div
                    style={{
                      height: '100%',
                      backgroundColor: '#d946ef',
                      borderRadius: '9999px'
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${lang.percent}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: '600', minWidth: '45px', textAlign: 'right' }}>
                  {lang.percent}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Follower active times */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Follower active times
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>
        <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '14px' }}>
          Based on your current time zone (GMT+05:30)
        </div>

        {/* Day Selector */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          {daysOfWeek.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: isSelected ? '#272932' : 'transparent',
                  border: isSelected ? '1px solid #475569' : '1px solid #23252d',
                  color: isSelected ? '#ffffff' : '#94a3b8',
                  fontSize: '13px',
                  fontWeight: isSelected ? '700' : '500',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Active Times Vertical Bar Chart */}
        <div style={{
          height: '160px',
          display: 'flex',
          alignItems: 'flex-end',
          gap: '10px',
          paddingBottom: '24px',
          borderBottom: '1px solid #1f222b',
          position: 'relative',
        }}>
          {demographics.activeHours.map((h) => {
            const isPeak = h.value >= 90;
            return (
              <div
                key={h.hour}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: '100%',
                  justifyContent: 'flex-end',
                }}
              >
                <motion.div
                  style={{
                    width: '100%',
                    backgroundColor: isPeak ? '#d946ef' : '#272932',
                    borderRadius: '6px',
                    originY: 1,
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${h.value}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
                <span style={{
                  position: 'absolute',
                  bottom: '2px',
                  fontSize: '11px',
                  color: '#94a3b8',
                  fontWeight: '500'
                }}>
                  {h.hour}
                </span>
              </div>
            );
          })}
        </div>

        {/* When followers are most active summary */}
        <div style={{ marginTop: '20px' }}>
          <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#ffffff', marginBottom: '10px' }}>
            When followers are most active
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {demographics.mostActiveTimes.map((item, idx) => (
              <div key={idx} style={{ fontSize: '13px', color: '#e2e8f0' }}>
                <span style={{ fontWeight: '600' }}>{item.day}</span>
                <span style={{ color: '#94a3b8', marginLeft: '6px' }}>{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudienceTab;
