import React from 'react';
import { Wifi, Battery } from 'lucide-react';

const DynamicIslandHeader = () => {
  return (
    <div style={{
      width: '100%',
      padding: '10px 18px 4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontSize: '13px',
      fontWeight: '600',
      userSelect: 'none',
      letterSpacing: '-0.2px',
    }}>
      {/* Left Time */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span>11:34</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.8 }}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      </div>

      {/* Center Dynamic Island pill */}
      <div style={{
        backgroundColor: '#0b0c10',
        border: '1px solid #1a1b20',
        borderRadius: '20px',
        padding: '3px 10px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '11px',
        fontWeight: '500',
        color: '#e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.6)',
      }}>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          backgroundColor: '#1d4ed8',
          fontSize: '9px',
          color: '#fff',
          fontWeight: '700'
        }}>
          1
        </span>
        <span style={{ fontSize: '11px', color: '#94a3b8' }}>((•))</span>
        <span style={{ fontWeight: '500' }}>1 device</span>
      </div>

      {/* Right status indicators */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.2px', opacity: 0.9 }}>5G+</span>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5px', height: '10px' }}>
          <div style={{ width: '2.5px', height: '3px', backgroundColor: '#fff', borderRadius: '1px' }}></div>
          <div style={{ width: '2.5px', height: '5px', backgroundColor: '#fff', borderRadius: '1px' }}></div>
          <div style={{ width: '2.5px', height: '7.5px', backgroundColor: '#fff', borderRadius: '1px' }}></div>
          <div style={{ width: '2.5px', height: '10px', backgroundColor: '#fff', borderRadius: '1px' }}></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          <div style={{
            width: '18px',
            height: '10px',
            border: '1.5px solid #fff',
            borderRadius: '2.5px',
            padding: '1px',
            display: 'flex',
            alignItems: 'center'
          }}>
            <div style={{ width: '71%', height: '100%', backgroundColor: '#fff', borderRadius: '1px' }}></div>
          </div>
          <span style={{ fontSize: '11px', marginLeft: '1px' }}>71%</span>
        </div>
      </div>
    </div>
  );
};

export default DynamicIslandHeader;
