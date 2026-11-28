import React, { useState } from 'react';
import { ArrowLeft, Share, Info, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TopNavBar = ({ onBack, title = "Your dashboard" }) => {
  const navigate = useNavigate();
  const [showInfo, setShowInfo] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <div style={{
        width: '100%',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#000000',
        borderBottom: 'none',
      }}>
        {/* Left Arrow */}
        <button
          onClick={onBack || (() => navigate(-1))}
          style={{
            background: 'none',
            border: 'none',
            color: '#ffffff',
            padding: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label="Back"
        >
          <ArrowLeft size={24} strokeWidth={2.2} />
        </button>

        {/* Center Title */}
        <h1 style={{
          fontSize: '18px',
          fontWeight: '700',
          color: '#ffffff',
          margin: 0,
          letterSpacing: '-0.2px',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        }}>
          {title}
        </h1>

        {/* Right Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={handleShare}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              padding: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
            aria-label="Share"
            title="Share dashboard"
          >
            <Share size={20} strokeWidth={2} />
            {copied && (
              <span style={{
                position: 'absolute',
                top: '28px',
                right: 0,
                backgroundColor: '#262626',
                color: '#fff',
                fontSize: '11px',
                padding: '3px 8px',
                borderRadius: '6px',
                whiteSpace: 'nowrap',
                zIndex: 100,
                border: '1px solid #3f3f46',
              }}>
                Link copied!
              </span>
            )}
          </button>

          <button
            onClick={() => setShowInfo(!showInfo)}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              padding: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Info"
            title="Dashboard Info & Settings"
          >
            <Info size={21} strokeWidth={2} />
          </button>
        </div>
      </div>

      {showInfo && (
        <div style={{
          backgroundColor: '#18191e',
          borderBottom: '1px solid #27272a',
          padding: '14px 16px',
          fontSize: '13px',
          color: '#a1a1aa',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          animation: 'fadeIn 0.15s ease-out',
        }}>
          <div>
            <strong style={{ color: '#fff' }}>About your dashboard</strong>
            <p style={{ margin: '3px 0 0 0', fontSize: '12px' }}>
              Track views, audience demographics, content reach, and viral growth curves.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginLeft: '12px' }}>
            <button
              onClick={() => navigate('/form')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                background: '#2e1035',
                border: '1px solid #a21caf',
                color: '#f5d0fe',
                padding: '5px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '11.5px',
                fontWeight: '600',
              }}
            >
              <Edit3 size={13} />
              <span>Data Form</span>
            </button>
            <button
              onClick={() => setShowInfo(false)}
              style={{
                background: '#27272a',
                border: 'none',
                color: '#fff',
                padding: '5px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '11.5px',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TopNavBar;
