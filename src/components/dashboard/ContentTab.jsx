import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart, MessageCircle, Send, Play, Repeat2, Bookmark, Reply, Upload } from 'lucide-react';
import { useData } from '../../context/DataContext';

const ContentTab = ({ data, timePeriod, onOpenTimePeriodModal }) => {
  const [activeFilter, setActiveFilter] = useState('Latest');
  const [selectedContentType, setSelectedContentType] = useState('All content');

  const { reelsList } = useData();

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
  const items = [...(reelsList || [])].sort((a, b) => {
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

      {/* Feed List of Reels with Compact Spacing */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {items.map((item, index) => {
          const rightMetric = getRightMetric(item);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(index * 0.025, 0.3) }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                padding: '2px 0',
                cursor: 'pointer',
              }}
            >
              {/* Left Thumbnail with Video Play Badge matching media_1795887133917_1a8ac3e4.jpg */}
              <div style={{
                width: '48px',
                height: '72px',
                borderRadius: '6px',
                backgroundColor: item.thumbnailBg || '#1e1c24',
                position: 'relative',
                overflow: 'hidden',
                flexShrink: 0,
                boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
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
                      width: '24px',
                      height: '32px',
                      borderRadius: '5px',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 1,
                    }}>
                      <div style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#94a3b8', marginBottom: '2px' }} />
                      <div style={{ width: '15px', height: '13px', borderRadius: '3px', backgroundColor: '#64748b' }} />
                    </div>
                  </>
                )}

                {/* Instagram Native White Play Badge with Black Play Icon */}
                <div style={{
                  position: 'absolute',
                  bottom: '3px',
                  right: '3px',
                  width: '14px',
                  height: '14px',
                  borderRadius: '3.5px',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.6)',
                }}>
                  <Play size={8} fill="#000000" color="#000000" style={{ marginLeft: '1px' }} />
                </div>
              </div>

              {/* Middle Content Details */}
              <div style={{ flex: 1, minWidth: 0 }}>
                {/* Title and Timestamp in same row */}
                <div style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '6px',
                  marginBottom: '4px',
                  minWidth: 0,
                }}>
                  <span style={{
                    fontSize: '12.5px',
                    fontWeight: '600',
                    color: '#ffffff',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    lineHeight: 1.3,
                    flex: 1,
                  }}>
                    {item.title}
                  </span>
                  <span style={{
                    fontSize: '11px',
                    color: '#8e8e93',
                    flexShrink: 0,
                    fontWeight: '400',
                  }}>
                    {item.timeAgo}
                  </span>
                </div>

                {/* Instagram Interactions Row: Heart, Comment, Share (Paper Airplane) */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '11px',
                  color: '#94a3b8',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Heart size={11.5} color="#94a3b8" />
                    <span>{item.likes}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <MessageCircle size={11.5} color="#94a3b8" />
                    <span>{item.comments ?? 0}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Send size={11.5} color="#94a3b8" />
                    <span>{item.shares ?? 0}</span>
                  </div>
                </div>
              </div>

              {/* Right Metric Counter (Bold Views Count + Views Subtitle) */}
              <div style={{
                textAlign: 'right',
                flexShrink: 0,
                paddingLeft: '10px',
                minWidth: '48px',
              }}>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  color: '#ffffff',
                  letterSpacing: '-0.3px',
                  lineHeight: 1.2,
                }}>
                  {rightMetric.value}
                </div>
                <div style={{
                  fontSize: '10.5px',
                  color: '#8e8e93',
                  fontWeight: '500',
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
