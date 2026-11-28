import React from 'react';
import { Check, ChevronRight } from 'lucide-react';

const TimePeriodModal = ({ isOpen, onClose, selectedPeriod, onSelectPeriod }) => {
  if (!isOpen) return null;

  const options = [
    { id: '7d', label: '7 days' },
    { id: '14d', label: '14 days' },
    { id: '30d', label: '30 days' },
    { id: '60d', label: '60 days' },
    { id: '90d', label: '90 days' },
    { id: '180d', label: '180 days', subtext: 'With Meta One' },
    { id: 'custom', label: 'Custom', isCustom: true },
  ];

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.55)',
        zIndex: 999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '0 16px',
      }}
    >
      <div style={{
        width: '100%',
        maxWidth: '430px',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        paddingTop: '90px',
        paddingRight: '4px',
      }}>
        {/* Dropdown Card matching media_1795855920829_a9979ffc.jpg 1:1 */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '202px',
            height: 'fit-content',
            alignSelf: 'flex-start',
            backgroundColor: '#25282d',
            borderRadius: '22px',
            boxShadow: '0 18px 48px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.06)',
            overflow: 'hidden',
            padding: '16px 0 14px',
            color: '#ffffff',
            animation: 'dropdownScale 0.16s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        >
          {/* Header */}
          <div style={{
            padding: '0 22px 12px',
            fontSize: '13px',
            color: '#9ca3af',
            fontWeight: '400',
            letterSpacing: '-0.1px',
          }}>
            Time period
          </div>

          {/* Options */}
          {options.map((opt) => {
            const isSelected = selectedPeriod === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => {
                  if (!opt.isCustom) {
                    onSelectPeriod(opt.id);
                    onClose();
                  } else {
                    onClose();
                  }
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: opt.subtext ? '8px 22px 9px' : '10px 22px',
                  cursor: 'pointer',
                  backgroundColor: 'transparent',
                  transition: 'background-color 0.12s ease',
                  userSelect: 'none',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div>
                  <div style={{
                    fontSize: '15.5px',
                    fontWeight: '400',
                    color: '#ffffff',
                    letterSpacing: '-0.2px',
                    lineHeight: 1.25,
                  }}>
                    {opt.label}
                  </div>
                  {opt.subtext && (
                    <div style={{
                      fontSize: '12px',
                      color: '#0095f6',
                      marginTop: '2px',
                      fontWeight: '400',
                    }}>
                      {opt.subtext}
                    </div>
                  )}
                </div>

                {isSelected && !opt.isCustom && (
                  <Check size={18} color="#ffffff" strokeWidth={2.4} />
                )}
                {opt.isCustom && (
                  <ChevronRight size={18} color="#ffffff" strokeWidth={2} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TimePeriodModal;
