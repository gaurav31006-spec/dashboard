import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Info, User, ExternalLink, Store, Heart, MessageCircle, Repeat2, Upload, Bookmark, Reply } from 'lucide-react';
import { parseViewsInput, getCleanCeilingTick } from '../../context/DataContext';

const PerformanceTab = ({ data, timePeriod, onOpenTimePeriodModal, onSelectPeriod, isLoading }) => {
  const [selectedMetricId, setSelectedMetricId] = useState('views');
  const [activeInteractionFilter, setActiveInteractionFilter] = useState('All');
  const [activeTooltip, setActiveTooltip] = useState(null);

  const { performanceCards, viewsChart, viewsByContentType, interactionsByContentType, profileActivity } = data;

  // Helper to format tick labels into compact K/M values
  const formatTickVal = (val) => {
    if (!val || isNaN(val)) return '0';
    if (val >= 1000000) return (val / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(Math.round(val));
  };

  // Determine current period views value (e.g. 560K or 564,009)
  const currentViewsVal = parseViewsInput(data.summary?.views) || 564009;

  // Upper limit rounded up to clean ceiling (e.g. 560k -> 600k)
  const ceilingUpperLimit = getCleanCeilingTick(currentViewsVal);

  // Graph Y-axis limits dynamically matching the ceiling
  const displayMaxTick = viewsChart?.customMaxTick || formatTickVal(ceilingUpperLimit);
  const displayMidTick = viewsChart?.customMidTick || formatTickVal(ceilingUpperLimit / 2);
  const displayMinTick = '0';

  const chartPoints = viewsChart.points || [];
  const currentMaxVal = Math.max(...chartPoints.map(p => p.val), 1);

  // Interaction filter chips matching media_1795885967598_d60124f0.jpg
  const interactionChips = [
    { id: 'All', label: 'All' },
    { id: 'Likes', label: 'Likes', icon: Heart },
    { id: 'Comments', label: 'Comments', icon: MessageCircle },
    { id: 'Reposts', label: 'Reposts', icon: Repeat2 },
    { id: 'Shares', label: 'Shares', icon: Upload },
    { id: 'Saves', label: 'Saves', icon: Bookmark },
    { id: 'Replies', label: 'Replies', icon: Reply },
  ];

  // Organic Monotone Cubic Spline (Fritsch-Carlson algorithm as in D3.js curveMonotoneX)
  // Perfectly preserves peaks and valleys without artificial overshooting or bloated loops
  const svgWidth = 300;
  const svgHeight = 150;
  const paddingX = 4;
  const paddingY = 8;

  const pointsCoords = chartPoints.map((pt, i) => {
    const total = Math.max(chartPoints.length - 1, 1);
    const x = paddingX + (i / total) * (svgWidth - 2 * paddingX);
    // Peak approaches current views value relative to the ceiling upper limit
    const normalizedVal = (pt.val / currentMaxVal) * (currentViewsVal * 0.98);
    const yRatio = Math.min(normalizedVal / ceilingUpperLimit, 0.96);
    const y = (svgHeight - paddingY) - yRatio * (svgHeight - 2 * paddingY);
    const displayVal = Math.round((pt.val / currentMaxVal) * currentViewsVal);
    return { x, y, pt: { ...pt, displayVal }, i };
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
        tangents[i] = 0; // Flat local extrema (peak or valley)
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
      {isLoading ? (
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '6px',
          marginBottom: '14px',
          scrollbarWidth: 'none',
        }}>
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="ig-skeleton-card"
              style={{
                minWidth: '138px',
                height: '74px',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      ) : (
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '6px',
          marginBottom: '14px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          {performanceCards.map((card) => {
            const isSelected = selectedMetricId === card.id;
            return (
              <div
                key={card.id}
                onClick={() => setSelectedMetricId(card.id)}
                style={{
                  minWidth: '138px',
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
      )}

      {/* Open Analytics Chart directly on pure black background */}
      {isLoading ? (
        <div
          className="ig-skeleton-card"
          style={{
            width: '100%',
            height: '168px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.04)',
            marginBottom: '16px',
          }}
        />
      ) : (
        <div style={{
          padding: '6px 0 12px',
          marginBottom: '16px',
        }}>
          {/* Chart Y-Axis and Canvas Container */}
          <div style={{ display: 'flex', height: '142px', position: 'relative' }}>
            {/* Y-Axis Labels matching user views limit */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              fontSize: '11px',
              color: '#8e8e93',
              paddingRight: '12px',
              minWidth: '42px',
              textAlign: 'right',
              fontWeight: '500',
              userSelect: 'none',
            }}>
              <span>{displayMaxTick}</span>
              <span>{displayMidTick}</span>
              <span>{displayMinTick}</span>
            </div>

            {/* SVG Chart */}
            <div style={{ flex: 1, position: 'relative' }}>
              {/* Horizontal Grid lines */}
              <div style={{ position: 'absolute', top: '8px', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />
              <div style={{ position: 'absolute', bottom: '10px', left: 0, right: 0, height: '1px', backgroundColor: '#232630' }} />

              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                preserveAspectRatio="none"
                style={{ width: '100%', height: '100%', overflow: 'visible' }}
                onMouseLeave={() => setActiveTooltip(null)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const mouseX = e.clientX - rect.left;
                  const ratio = Math.max(0, Math.min(1, mouseX / rect.width));
                  const index = Math.round(ratio * (pointsCoords.length - 1));
                  setActiveTooltip(index);
                }}
              >
                {/* Optional Subtle Vertical Crosshair on Hover (No dots) */}
                {activeTooltip !== null && pointsCoords[activeTooltip] && (
                  <line
                    x1={pointsCoords[activeTooltip].x}
                    y1={8}
                    x2={pointsCoords[activeTooltip].x}
                    y2={svgHeight - paddingY}
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                )}

                <defs>
                  <linearGradient id="viewsAreaGradientPerf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d946ef" stopOpacity="0.25" />
                    <stop offset="60%" stopColor="#d946ef" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#d946ef" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Soft Translucent Area Fill Under Smooth Growth Curve */}
                {areaD && (
                  <motion.path
                    d={areaD}
                    fill="url(#viewsAreaGradientPerf)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  />
                )}

                {/* Genuine Smooth Spline Growth Curve Line */}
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
                    transition={{ duration: 1.0, ease: "easeOut" }}
                  />
                )}
              </svg>

              {/* Hover Tooltip (Clean header pill - NO DOTS on graph) */}
              {activeTooltip !== null && pointsCoords[activeTooltip] && (
                <div style={{
                  position: 'absolute',
                  top: '2px',
                  right: '6px',
                  backgroundColor: '#272a34',
                  border: '1px solid #3f4452',
                  borderRadius: '6px',
                  padding: '3px 8px',
                  fontSize: '10.5px',
                  color: '#fff',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
                  zIndex: 10,
                  pointerEvents: 'none',
                }}>
                  <span style={{ color: '#94a3b8' }}>{pointsCoords[activeTooltip].pt.date}: </span>
                  <strong style={{ color: '#d946ef' }}>
                    {(pointsCoords[activeTooltip].pt.displayVal || pointsCoords[activeTooltip].pt.val).toLocaleString()} views
                  </strong>
                </div>
              )}
            </div>
          </div>

          {/* X-Axis Labels */}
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
            {viewsChart.labels.map(l => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      )}

      {/* Authentic Instagram Section Divider (Full-Width) matching Image 5 */}
      <div style={{
        height: '8px',
        backgroundColor: '#21242a',
        margin: '20px -16px 20px',
      }} />

      {/* Views by content type */}
      <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
              Views by content type
            </h3>
            <Info size={14} color="#a1a1aa" />
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: '14px', marginBottom: '12px', fontSize: '11.5px', color: '#a1a1aa' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#ec4899' }} />
              <span>Followers</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#d946ef' }} />
              <span>Non-followers</span>
            </div>
          </div>

          {/* Animated Progress Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {viewsByContentType.map((item) => (
              <div key={item.type}>
                <div style={{ fontSize: '12.5px', color: '#f1f5f9', fontWeight: '500', marginBottom: '4px' }}>
                  {item.type}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    flex: 1,
                    height: '5px',
                    backgroundColor: '#272932',
                    borderRadius: '9999px',
                    overflow: 'hidden'
                  }}>
                    <motion.div
                      style={{
                        height: '100%',
                        backgroundColor: item.color,
                        borderRadius: '9999px'
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percent}%` }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                  </div>
                  <div style={{ fontSize: '12px', color: '#ffffff', fontWeight: '600', minWidth: '38px', textAlign: 'right' }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      {/* Interactions by content type */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Interactions by content type
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {interactionChips.map((chip) => {
            const isActive = activeInteractionFilter === chip.id;
            const Icon = chip.icon;
            return (
              <button
                key={chip.id}
                onClick={() => setActiveInteractionFilter(chip.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  backgroundColor: isActive ? '#ffffff' : '#21242a',
                  border: 'none',
                  color: isActive ? '#000000' : '#ffffff',
                  fontSize: '12.5px',
                  fontWeight: isActive ? '700' : '500',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease',
                }}
              >
                {Icon && <Icon size={14} color={isActive ? '#000000' : '#94a3b8'} />}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '14px', marginBottom: '14px', fontSize: '12px', color: '#a1a1aa' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ec4899' }} />
            <span>Followers</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#d946ef' }} />
            <span>Non-followers</span>
          </div>
        </div>

        {/* Animated Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {interactionsByContentType.map((item) => (
            <div key={item.type}>
              <div style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500', marginBottom: '6px' }}>
                {item.type}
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
                      backgroundColor: item.color,
                      borderRadius: '9999px'
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percent}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: '600', minWidth: '42px', textAlign: 'right' }}>
                  {item.value}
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

      {/* Profile activity */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
            Profile activity
          </h3>
          <Info size={16} color="#a1a1aa" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Profile visits */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#181920',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}>
                <User size={16} />
              </div>
              <span style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500' }}>
                Profile visits
              </span>
            </div>
            <span style={{ fontSize: '13.5px', color: '#ffffff', fontWeight: '600' }}>
              {profileActivity[0].value}
            </span>
          </div>

          {/* Bio link taps */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#181920',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}>
                <ExternalLink size={16} />
              </div>
              <span style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500' }}>
                Bio link taps
              </span>
            </div>
            <span style={{ fontSize: '13.5px', color: '#ffffff', fontWeight: '600' }}>
              {profileActivity[1].value}
            </span>
          </div>

          {/* Business address taps */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#181920',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}>
                <Store size={16} />
              </div>
              <span style={{ fontSize: '13px', color: '#f1f5f9', fontWeight: '500' }}>
                Business address taps
              </span>
            </div>
            <span style={{ fontSize: '13.5px', color: '#ffffff', fontWeight: '600' }}>
              {profileActivity[2].value}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceTab;
