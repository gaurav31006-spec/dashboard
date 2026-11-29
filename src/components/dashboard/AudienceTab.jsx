import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Info } from 'lucide-react';
import { useData, parseViewsInput, getFollowerCeiling } from '../../context/DataContext';

const AudienceTab = ({ data, timePeriod, onOpenTimePeriodModal, onSelectPeriod }) => {
  const [selectedCardId, setSelectedCardId] = useState('followers');
  const [locationType, setLocationType] = useState('Countries');
  const [selectedDay, setSelectedDay] = useState('Su');

  const { demographics } = useData();

  const { audienceCards, followerGrowthChart } = data;
  const daysOfWeek = ['Su', 'M', 'Tu', 'W', 'Th', 'F', 'Sa'];

  // Dynamic Follower upper limit calculation
  const followersVal = data.summary?.followers || audienceCards?.find(c => c.id === 'followers')?.value || '286';
  const followersNum = parseViewsInput(followersVal);

  const dynamicMaxLimit = getFollowerCeiling(followersNum);
  const dynamicMidLimit = Math.round(dynamicMaxLimit / 2);

  const formatFollowerTick = (val) => {
    if (val >= 1000000) return (val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1) + 'M';
    if (val >= 10000) return (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'K';
    return val.toLocaleString();
  };

  const displayMaxTick = formatFollowerTick(dynamicMaxLimit);
  const displayMidTick = formatFollowerTick(dynamicMidLimit);
  const displayMinTick = '0';

  const svgWidth = 300;
  const svgHeight = 140;
  const paddingX = 10;
  const paddingY = 12;

  const rawPoints = followerGrowthChart?.points || [];
  const currentMaxVal = Math.max(...rawPoints.map(p => p.val || 1), 1);
  const currentFollowersVal = followersNum > 0 ? followersNum : currentMaxVal;

  const pointsCoords = rawPoints.map((pt, i) => {
    const x = paddingX + (i / (rawPoints.length - 1 || 1)) * (svgWidth - 2 * paddingX);
    // Proportionally scale points so curve smoothly reaches user's followers count
    const scaledVal = Math.round((pt.val / currentMaxVal) * currentFollowersVal);
    const normalizedVal = Math.min(scaledVal, dynamicMaxLimit);
    const ratio = normalizedVal / dynamicMaxLimit;
    const y = (svgHeight - paddingY) - ratio * (svgHeight - 2 * paddingY);
    return { x, y };
  });

  const getMonotoneSplinePath = (points) => {
    const n = points.length;
    if (n === 0) return '';
    if (n === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    if (n === 2) {
      return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)} L ${points[1].x.toFixed(1)} ${points[1].y.toFixed(1)}`;
    }

    const dx = new Float64Array(n - 1);
    const dy = new Float64Array(n - 1);
    const m = new Float64Array(n - 1);

    for (let i = 0; i < n - 1; i++) {
      dx[i] = points[i + 1].x - points[i].x;
      dy[i] = points[i + 1].y - points[i].y;
      m[i] = dx[i] !== 0 ? dy[i] / dx[i] : 0;
    }

    const tangents = new Float64Array(n);
    tangents[0] = m[0];
    tangents[n - 1] = m[n - 2];

    for (let i = 1; i < n - 1; i++) {
      const mPrev = m[i - 1];
      const mNext = m[i];
      if (mPrev * mNext <= 0) {
        tangents[i] = 0;
      } else {
        const dxPrev = dx[i - 1];
        const dxNext = dx[i];
        const common = dxPrev + dxNext;
        tangents[i] = (3 * common) / ((common + dxNext) / mPrev + (common + dxPrev) / mNext);
      }
    }

    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const h = dx[i];
      const cp1x = p1.x + h / 3;
      const cp1y = p1.y + (tangents[i] * h) / 3;
      const cp2x = p2.x - h / 3;
      const cp2y = p2.y - (tangents[i + 1] * h) / 3;

      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  };

  const pathD = getMonotoneSplinePath(pointsCoords);
  const areaD = pointsCoords.length > 0
    ? `${pathD} L ${pointsCoords[pointsCoords.length - 1].x.toFixed(1)} ${(svgHeight - paddingY).toFixed(1)} L ${pointsCoords[0].x.toFixed(1)} ${(svgHeight - paddingY).toFixed(1)} Z`
    : '';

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
          const displayValue = card.id === 'followers'
            ? (data.summary?.followers || card.value)
            : card.id === 'netFollowers'
              ? (data.summary?.netFollowers || card.value)
              : card.value;
          const displayChange = card.id === 'followers'
            ? (data.summary?.followersChange || card.change)
            : card.change;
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
                {displayValue}
              </div>
              {displayChange && (
                <div style={{ fontSize: '10.5px', color: '#22c55e', fontWeight: '600', marginTop: '2px' }}>
                  {displayChange} {card.vs}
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
            fontSize: '10.5px',
            color: '#8e8e93',
            paddingRight: '12px',
            minWidth: '40px',
            textAlign: 'right',
            fontWeight: '500',
          }}>
            <span>{displayMaxTick}</span>
            <span>{displayMidTick}</span>
            <span>{displayMinTick}</span>
          </div>

          {/* SVG line with animation */}
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', top: '8px', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />
            <div style={{ position: 'absolute', bottom: '10px', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />

            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              preserveAspectRatio="none"
              style={{ width: '100%', height: '100%', overflow: 'visible' }}
            >
              <defs>
                <linearGradient id="followerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d946ef" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#d946ef" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {areaD && (
                <motion.path
                  d={areaD}
                  fill="url(#followerGradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
              )}

              {pathD && (
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="#d946ef"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                />
              )}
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
                  height: '6.5px',
                  backgroundColor: '#25272d',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <motion.div
                    style={{
                      height: '100%',
                      backgroundColor: g.color || (g.label === 'Women' ? '#c93acd' : '#eb83e5'),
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
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#c93acd' }} />
            <span style={{ color: '#ffffff' }}>Women</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#eb83e5' }} />
            <span style={{ color: '#ffffff' }}>Men</span>
          </div>
        </div>

        {/* Age breakdown bars with animation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {(demographics.ageRange || []).map((item) => (
            <div key={item.range}>
              <div style={{ fontSize: '13.5px', color: '#ffffff', fontWeight: '500', marginBottom: '6px' }}>
                {item.range}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  flex: 1,
                  height: '6.5px',
                  backgroundColor: '#25272d',
                  borderRadius: '9999px',
                  display: 'flex',
                  gap: (item.women > 0 && item.men > 0) ? '3px' : '0px',
                }}>
                  {item.women > 0 && (
                    <motion.div
                      style={{
                        height: '100%',
                        backgroundColor: '#c93acd',
                        borderRadius: '9999px',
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
                        backgroundColor: '#eb83e5',
                        borderRadius: '9999px',
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.men}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  )}
                </div>
                <div style={{ fontSize: '13.5px', color: '#ffffff', fontWeight: '600', minWidth: '46px', textAlign: 'right' }}>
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Top locations
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>

        {/* Toggle Pills: Countries | Cities */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            onClick={() => setLocationType('Countries')}
            style={{
              padding: '7px 20px',
              borderRadius: '9999px',
              backgroundColor: locationType === 'Countries' ? '#2b2e36' : 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            Countries
          </button>
          <button
            onClick={() => setLocationType('Cities')}
            style={{
              padding: '7px 20px',
              borderRadius: '9999px',
              backgroundColor: locationType === 'Cities' ? '#2b2e36' : 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: '600',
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
                  height: '6.5px',
                  backgroundColor: '#25272d',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <motion.div
                    style={{
                      height: '100%',
                      backgroundColor: '#eb83e5',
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
