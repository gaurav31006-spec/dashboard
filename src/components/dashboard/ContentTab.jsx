import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart, Play } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { contentReelsList as defaultReelsList } from '../../data/instagramDashboardData';

// 1:1 Instagram Direct / Share Icon matching reference screenshot media_1795922195370_179c5cae.jpg
const IgShareIcon = ({ size = 11.5, color = '#8e8e93' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="3 4 21 4 12 21 3 4" />
    <line x1="12" y1="12" x2="12" y2="21" />
    <line x1="12" y1="12" x2="21" y2="4" />
  </svg>
);

// 1:1 Instagram Comment Bubble Icon matching reference screenshot media_1795922195370_179c5cae.jpg
const IgCommentIcon = ({ size = 11.5, color = '#8e8e93' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ transform: 'scaleX(-1)' }}
  >
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);

const ContentTab = ({ data, timePeriod, onOpenTimePeriodModal }) => {
  const [activeFilter, setActiveFilter] = useState('Latest');
  const [selectedContentType, setSelectedContentType] = useState('All content');

  const { reelsList } = useData();

  // Guarantee latest non-zero values even if browser had old cached localStorage
  const effectiveReels = (reelsList && reelsList.length > 0 && reelsList[0]?.shares > 0)
    ? reelsList
    : defaultReelsList;

  // Filter chips including Reposts, Shares, Saves, Replies matching media_1795885967598_d60124f0.jpg
  const filterChips = [
    'Latest',
    'Views',
    'Viewers',
    'Follows',
    'Likes',
    'Comments',
    'Reposts',
    'Shares',
    'Saves',
    'Replies'
  ];

  // Sort items according to active filter
  const items = [...effectiveReels].sort((a, b) => {
    if (activeFilter === 'Views') return (b.viewsRaw || 0) - (a.viewsRaw || 0);
    if (activeFilter === 'Likes') return (b.likes || 0) - (a.likes || 0);
    if (activeFilter === 'Comments') return (b.comments || 0) - (a.comments || 0);
    if (activeFilter === 'Reposts') return (b.reposts || 0) - (a.reposts || 0);
    if (activeFilter === 'Shares') return (b.shares || 0) - (a.shares || 0);
    if (activeFilter === 'Saves') return (b.saves || 0) - (a.saves || 0);
    if (activeFilter === 'Replies') return (b.replies || 0) - (a.replies || 0);
    return 0; // Latest order
  });

  // Helper to determine right-side metric display
  const getRightMetric = (item) => {
    if (activeFilter === 'Likes') return { value: item.likes, label: 'Likes' };
    if (activeFilter === 'Comments') return { value: item.comments || 0, label: 'Comments' };
    if (activeFilter === 'Reposts') return { value: item.reposts || 0, label: 'Reposts' };
    if (activeFilter === 'Shares') return { value: item.shares || 0, label: 'Shares' };
    if (activeFilter === 'Saves') return { value: item.saves || 0, label: 'Saves' };
    if (activeFilter === 'Replies') return { value: item.replies || 0, label: 'Replies' };
    return { value: item.views, label: 'Views' };
  };

  return (
    <div style={{ padding: '14px 16px 80px' }}>
      {/* Header Row: All content & Date Range */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px',
      }}>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: '#ffffff',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: 0,
            letterSpacing: '-0.2px',
          }}
        >
          <span>{selectedContentType}</span>
          <ChevronDown size={17} />
        </button>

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

      {/* Filter Chips Carousel */}
      <div style={{
        display: 'flex',
        gap: '6px',
        overflowX: 'auto',
        marginBottom: '14px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        paddingBottom: '2px',
      }}>
        {filterChips.map((chip) => {
          const isActive = activeFilter === chip;
          return (
            <button
              key={chip}
              onClick={() => setActiveFilter(chip)}
              style={{
                padding: '6px 14px',
                borderRadius: '9999px',
                backgroundColor: isActive ? '#ffffff' : '#21242a',
                border: 'none',
                color: isActive ? '#000000' : '#ffffff',
                fontSize: '12px',
                fontWeight: isActive ? '700' : '500',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
              }}
            >
              {chip}
            </button>
          );
        })}
      </div>

      {/* Feed List of Reels with Compact Spacing matching reference image */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {items.map((item, index) => {
          const rightMetric = getRightMetric(item);
          const needsOverlayPlayBadge = !item.image || (item.image && item.image.startsWith('data:'));

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: Math.min(index * 0.02, 0.25) }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                padding: '2px 0',
                cursor: 'pointer',
              }}
            >
              {/* Left Thumbnail (Compact 38x54px matching reference image 1:1) */}
              <div style={{
                width: '38px',
                height: '54px',
                borderRadius: '5px',
                backgroundColor: item.thumbnailBg || '#1e1c24',
                position: 'relative',
                overflow: 'hidden',
                flexShrink: 0,
                boxShadow: '0 1px 4px rgba(0,0,0,0.5)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <>
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: `radial-gradient(circle at 50% 35%, rgba(217, 70, 239, 0.28), transparent 70%), linear-gradient(180deg, rgba(30,20,35,0.4) 0%, rgba(10,10,14,0.9) 100%)`
                    }} />

                    {/* Silhouette Graphic */}
                    <div style={{
                      width: '20px',
                      height: '26px',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 1,
                    }}>
                      <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#94a3b8', marginBottom: '2px' }} />
                      <div style={{ width: '12px', height: '10px', borderRadius: '2.5px', backgroundColor: '#64748b' }} />
                    </div>
                  </>
                )}

                {/* Instagram Native White Play Badge (rendered if custom upload or fallback) */}
                {needsOverlayPlayBadge && (
                  <div style={{
                    position: 'absolute',
                    bottom: '2.5px',
                    right: '2.5px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '3px',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.6)',
                  }}>
                    <Play size={7} fill="#000000" color="#000000" style={{ marginLeft: '1px' }} />
                  </div>
                )}
              </div>

              {/* Middle Content Details */}
              <div style={{ flex: 1, minWidth: 0 }}>
                {/* Caption and Timing strictly on ONE single line */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '4px',
                  minWidth: 0,
                }}>
                  <span style={{
                    fontSize: '11.8px',
                    fontWeight: '400',
                    color: '#ffffff',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    lineHeight: 1.25,
                    minWidth: 0,
                    flex: 1,
                    letterSpacing: '-0.1px',
                  }}>
                    {item.title}
                  </span>
                  <span style={{
                    fontSize: '11px',
                    color: '#8e8e93',
                    flexShrink: 0,
                    fontWeight: '400',
                    whiteSpace: 'nowrap',
                    textAlign: 'right',
                    minWidth: '26px',
                  }}>
                    {item.timeAgo}
                  </span>
                </div>

                {/* Instagram Interactions Row: Heart, Comment, Share (1:1 from reference photo) */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '11px',
                  fontSize: '11px',
                  color: '#8e8e93',
                  lineHeight: 1,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3.5px' }}>
                    <Heart size={11.5} color="#8e8e93" strokeWidth={1.8} />
                    <span>{item.likes}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '3.5px' }}>
                    <IgCommentIcon size={11.5} color="#8e8e93" />
                    <span>{item.comments ?? 0}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '3.5px' }}>
                    <IgShareIcon size={11.5} color="#8e8e93" />
                    <span>{item.shares ?? 0}</span>
                  </div>
                </div>
              </div>

              {/* Right Metric Counter (Bold Views Count + Views Subtitle) */}
              <div style={{
                textAlign: 'right',
                flexShrink: 0,
                paddingLeft: '10px',
                minWidth: '44px',
              }}>
                <div style={{
                  fontSize: '13.5px',
                  fontWeight: '700',
                  color: '#ffffff',
                  letterSpacing: '-0.2px',
                  lineHeight: 1.2,
                }}>
                  {rightMetric.value}
                </div>
                <div style={{
                  fontSize: '10.5px',
                  color: '#8e8e93',
                  fontWeight: '400',
                  marginTop: '1px',
                }}>
                  {rightMetric.label}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ContentTab;
