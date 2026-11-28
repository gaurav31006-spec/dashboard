import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronRight, TrendingUp, AlertCircle, Banknote, RotateCcw, Calendar } from 'lucide-react';

const HomeTab = ({ data, timePeriod, onOpenTimePeriodModal, onSelectPeriod, onNavigateTab, isLoadingSummary, isLoadingTools }) => {
  const { summary, startDateLabel, endDateLabel, vsLabel } = data;

  return (
    <div style={{ padding: '16px 16px 32px' }}>
      {/* Summary Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '14px',
      }}>
        <h2 style={{
          fontSize: '18px',
          fontWeight: '700',
          color: '#ffffff',
          margin: 0,
          letterSpacing: '-0.2px',
        }}>
          Summary
        </h2>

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
            padding: '4px 0',
          }}
        >
          <span>{data.timePeriodLabel}</span>
          <ChevronDown size={16} />
        </button>
      </div>

      {/* Summary Cards Bento Grid */}
      {isLoadingSummary ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gap: '10px',
          marginBottom: '26px',
        }}>
          {/* Left Big Card: Views Skeleton */}
          <div
            className="ig-skeleton-card"
            style={{
              borderRadius: '16px',
              minHeight: '175px',
              border: '1px solid rgba(255, 255, 255, 0.04)',
            }}
          />

          {/* Right Stacked Column Skeleton (Followers & Net followers) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              className="ig-skeleton-card"
              style={{
                borderRadius: '16px',
                height: '82px',
                border: '1px solid rgba(255, 255, 255, 0.04)',
              }}
            />
            <div
              className="ig-skeleton-card"
              style={{
                borderRadius: '16px',
                height: '82px',
                border: '1px solid rgba(255, 255, 255, 0.04)',
              }}
            />
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: '10px',
            marginBottom: '26px',
          }}
        >
          {/* Left Big Card: Views */}
          <div
            onClick={() => onNavigateTab && onNavigateTab('performance')}
            style={{
              backgroundColor: '#21242a',
              borderRadius: '16px',
              padding: '14px 13px 10px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '175px',
              cursor: 'pointer',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              transition: 'transform 0.15s ease, border-color 0.15s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(217, 70, 239, 0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)'}
          >
            <div>
              <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '500', marginBottom: '3px' }}>
                Views
              </div>
              <div style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.4px' }}>
                {summary.views}
              </div>
              <div style={{ fontSize: '10.5px', color: '#22c55e', fontWeight: '600', marginTop: '2px' }}>
                {summary.viewsChange} {vsLabel}
              </div>
            </div>

            {/* Sparkline Chart with Genuine Smooth Growth Curve */}
            <div style={{ marginTop: '10px', position: 'relative', width: '100%' }}>
              <svg
                viewBox="0 0 160 62"
                preserveAspectRatio="none"
                style={{ width: '100%', height: '52px', display: 'block', overflow: 'visible' }}
              >
                <defs>
                  <linearGradient id="viewsGradientHome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d946ef" stopOpacity="0.45" />
                    <stop offset="60%" stopColor="#d946ef" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#d946ef" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Gradient Area Fill - 100% Organic Compounding Growth Curve */}
                <motion.path
                  d={timePeriod === '7d'
                    ? "M 2 32 C 14 31, 26 29, 38 28 C 50 27, 62 25, 74 23 C 86 21, 98 18, 110 16 C 122 14, 134 11, 144 11 C 150 11, 155 17, 158 20 L 158 56 L 2 56 Z"
                    : "M 2 48 C 16 48, 30 46, 44 45 C 58 44, 72 43, 86 40 C 100 37, 114 32, 128 24 C 138 18, 148 10, 154 10 C 156 10, 158 14, 158 16 L 158 56 L 2 56 Z"
                  }
                  fill="url(#viewsGradientHome)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                />

                {/* Smooth Stroke Line - Authentic Organic Creator Views Progression */}
                <motion.path
                  d={timePeriod === '7d'
                    ? "M 2 32 C 14 31, 26 29, 38 28 C 50 27, 62 25, 74 23 C 86 21, 98 18, 110 16 C 122 14, 134 11, 144 11 C 150 11, 155 17, 158 20"
                    : "M 2 48 C 16 48, 30 46, 44 45 C 58 44, 72 43, 86 40 C 100 37, 114 32, 128 24 C 138 18, 148 10, 154 10 C 156 10, 158 14, 158 16"
                  }
                  fill="none"
                  stroke="#d946ef"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                />
              </svg>

              {/* Dates under sparkline aligned with chart ends */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '11px',
                color: '#94a3b8',
                marginTop: '5px',
                fontWeight: '500',
                padding: '0 2px',
              }}>
                <span>{startDateLabel}</span>
                <span>{endDateLabel}</span>
              </div>
            </div>
          </div>

          {/* Right Stacked Column (Followers & Net followers) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* Followers Card */}
            <div
              onClick={() => onNavigateTab && onNavigateTab('audience')}
              style={{
                backgroundColor: '#21242a',
                borderRadius: '16px',
                padding: '14px 14px',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                cursor: 'pointer',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                transition: 'border-color 0.15s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(217, 70, 239, 0.3)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)'}
            >
              <div style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '500', marginBottom: '4px' }}>
                Followers
              </div>
              <div style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.5px' }}>
                {summary.followers}
              </div>
              <div style={{ fontSize: '11px', color: '#22c55e', fontWeight: '600', marginTop: '2px' }}>
                {summary.followersChange} {vsLabel}
              </div>
            </div>

            {/* Net followers Card */}
            <div
              onClick={() => onNavigateTab && onNavigateTab('audience')}
              style={{
                backgroundColor: '#21242a',
                borderRadius: '16px',
                padding: '14px 14px',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                cursor: 'pointer',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                transition: 'border-color 0.15s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(217, 70, 239, 0.3)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)'}
            >
              <div style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '500', marginBottom: '4px' }}>
                Net followers
              </div>
              <div style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.5px' }}>
                {summary.netFollowers}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Authentic Instagram Section Divider (Full-Width) matching Image 4 & Image 6 */}
      <div style={{
        height: '8px',
        backgroundColor: '#21242a',
        margin: '22px -16px 20px',
      }} />

      {/* Tools Section directly on pure black background matching media_1795888077906_037ccdb5.jpg */}
      <div>
        {/* Tools Section Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px',
          cursor: 'pointer',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <h2 style={{
              fontSize: '17px',
              fontWeight: '700',
              color: '#ffffff',
              margin: 0,
              letterSpacing: '-0.2px',
            }}>
              Tools
            </h2>
            <ChevronRight size={18} color="#ffffff" />
          </div>
        </div>

        {/* Tools Grid (2 rows x 3 columns) */}
        {isLoadingTools ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
          }}>
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="ig-skeleton-card"
                style={{
                  borderRadius: '14px',
                  minHeight: '88px',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                }}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
            }}
          >
            {/* Account Status */}
            <div style={{
              backgroundColor: '#21242a',
              borderRadius: '14px',
              padding: '14px 11px',
              minHeight: '88px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#ffffff', lineHeight: 1.25 }}>
                Account Status
              </div>
              <div style={{
                width: '19px',
                height: '19px',
                borderRadius: '50%',
                backgroundColor: '#ea580c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: '12px',
              }}>
                <span style={{ color: '#fff', fontSize: '12px', fontWeight: '900', lineHeight: 1 }}>!</span>
              </div>
            </div>

            {/* Ad tools */}
            <div style={{
              backgroundColor: '#21242a',
              borderRadius: '14px',
              padding: '14px 11px',
              minHeight: '88px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#ffffff', lineHeight: 1.25 }}>
                Ad tools
              </div>
              <div style={{ marginTop: '12px' }}>
                <TrendingUp size={20} color="#cbd5e1" strokeWidth={2} />
              </div>
            </div>

            {/* Monetization */}
            <div style={{
              backgroundColor: '#21242a',
              borderRadius: '14px',
              padding: '14px 11px',
              minHeight: '88px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#ffffff', lineHeight: 1.25 }}>
                Monetization
              </div>
              <div style={{ marginTop: '12px' }}>
                <Banknote size={20} color="#cbd5e1" strokeWidth={2} />
              </div>
            </div>

            {/* Monthly recap */}
            <div style={{
              backgroundColor: '#21242a',
              borderRadius: '14px',
              padding: '14px 11px',
              minHeight: '88px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#ffffff', lineHeight: 1.25 }}>
                Monthly recap
              </div>
              <div style={{ marginTop: '12px' }}>
                <RotateCcw size={19} color="#cbd5e1" strokeWidth={2} />
              </div>
            </div>

            {/* Competitive insights */}
            <div style={{
              backgroundColor: '#21242a',
              borderRadius: '14px',
              padding: '14px 11px',
              minHeight: '88px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              cursor: 'pointer',
            }}>
              <div>
                <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#ffffff', lineHeight: 1.25 }}>
                  Competitive insights
                </div>
                <div style={{ fontSize: '11px', color: '#0095f6', fontWeight: '500', marginTop: '4px' }}>
                  Meta One
                </div>
              </div>
            </div>

            {/* Scheduled content */}
            <div style={{
              backgroundColor: '#21242a',
              borderRadius: '14px',
              padding: '14px 11px',
              minHeight: '88px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#ffffff', lineHeight: 1.25 }}>
                Scheduled content
              </div>
              <div style={{ marginTop: '12px' }}>
                <Calendar size={19} color="#cbd5e1" strokeWidth={2} />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default HomeTab;
