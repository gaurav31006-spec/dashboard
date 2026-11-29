import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowLeft, Save, Sparkles, RotateCcw, Plus, Trash2, CheckCircle2, Image as ImageIcon, Edit2, X, Upload } from 'lucide-react';

const DashboardFormPage = ({ onClose }) => {
  const navigate = useNavigate();
  const { periodsData, reelsList, demographics, updatePeriodData, updateReelsList, updateDemographics, resetToDefault } = useData();

  const [activePeriod, setActivePeriod] = useState('7d');
  const [toastMessage, setToastMessage] = useState('');

  // Local form state for selected period
  const currentPeriodData = periodsData[activePeriod] || periodsData['30d'];

  const [formData, setFormData] = useState({
    views: currentPeriodData.summary.views,
    viewsChange: currentPeriodData.summary.viewsChange,
    followers: currentPeriodData.summary.followers,
    followersChange: currentPeriodData.summary.followersChange,
    netFollowers: currentPeriodData.summary.netFollowers,
    viewers: currentPeriodData.performanceCards.find(c => c.id === 'viewers')?.value || '130,803',
    followerViews: currentPeriodData.performanceCards.find(c => c.id === 'followerViews')?.value || '7',
    nonFollowerViews: currentPeriodData.performanceCards.find(c => c.id === 'nonFollowerViews')?.value || '291,816',
    reelsViews: currentPeriodData.viewsByContentType.find(c => c.type === 'Reels')?.value || '291K',
    storiesViews: currentPeriodData.viewsByContentType.find(c => c.type === 'Stories')?.value || '5',
    reelsInteractions: currentPeriodData.interactionsByContentType.find(c => c.type === 'Reels')?.value || '27.8K',
    profileVisits: currentPeriodData.profileActivity.find(p => p.label === 'Profile visits')?.value || '12',
    bioLinkTaps: currentPeriodData.profileActivity.find(p => p.label === 'Bio link taps')?.value || '0',
    addressTaps: currentPeriodData.profileActivity.find(p => p.label === 'Business address taps')?.value || '0',
  });

  // Local reels list state
  const [localReels, setLocalReels] = useState(reelsList);

  // Reel form inputs with gallery image upload, title, views, likes, comments, shares, time
  const [newReelTitle, setNewReelTitle] = useState('');
  const [newReelViews, setNewReelViews] = useState('');
  const [newReelLikes, setNewReelLikes] = useState('');
  const [newReelComments, setNewReelComments] = useState('0');
  const [newReelShares, setNewReelShares] = useState('0');
  const [newReelTimeAgo, setNewReelTimeAgo] = useState('33m');
  const [newReelImage, setNewReelImage] = useState(null);
  const [editingReelId, setEditingReelId] = useState(null);

  // Update local form state when activePeriod changes
  useEffect(() => {
    const p = periodsData[activePeriod] || periodsData['30d'];
    setFormData({
      views: p.summary.views,
      viewsChange: p.summary.viewsChange,
      followers: p.summary.followers,
      followersChange: p.summary.followersChange,
      netFollowers: p.summary.netFollowers,
      viewers: p.performanceCards.find(c => c.id === 'viewers')?.value || '130,803',
      followerViews: p.performanceCards.find(c => c.id === 'followerViews')?.value || '7',
      nonFollowerViews: p.performanceCards.find(c => c.id === 'nonFollowerViews')?.value || '291,816',
      reelsViews: p.viewsByContentType.find(c => c.type === 'Reels')?.value || '291K',
      storiesViews: p.viewsByContentType.find(c => c.type === 'Stories')?.value || '5',
      reelsInteractions: p.interactionsByContentType.find(c => c.type === 'Reels')?.value || '27.8K',
      profileVisits: p.profileActivity.find(p => p.label === 'Profile visits')?.value || '12',
      bioLinkTaps: p.profileActivity.find(p => p.label === 'Bio link taps')?.value || '0',
      addressTaps: p.profileActivity.find(p => p.label === 'Business address taps')?.value || '0',
    });
  }, [activePeriod, periodsData]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();

    // Prepare updates
    const updates = {
      summary: {
        views: formData.views,
        viewsChange: formData.viewsChange,
        followers: formData.followers,
        followersChange: formData.followersChange,
        netFollowers: formData.netFollowers,
      },
      performanceCards: [
        { id: 'views', title: 'Views', value: formData.views, change: formData.viewsChange, vs: currentPeriodData.vsLabel },
        { id: 'viewers', title: 'Viewers', value: formData.viewers, change: '+103,711.9%', vs: currentPeriodData.vsLabel },
        { id: 'followerViews', title: 'Follower views', value: formData.followerViews, change: '+250%', vs: currentPeriodData.vsLabel },
        { id: 'nonFollowerViews', title: 'Non-follower views', value: formData.nonFollowerViews, change: '+216,060%', vs: currentPeriodData.vsLabel },
        { id: 'followers', title: 'Followers', value: formData.followers, change: formData.followersChange, vs: currentPeriodData.vsLabel },
      ],
      audienceCards: [
        { id: 'followers', title: 'Followers', value: formData.followers, change: formData.followersChange, vs: currentPeriodData.vsLabel },
        { id: 'netFollowers', title: 'Net followers', value: formData.netFollowers, change: '', vs: '' },
        { id: 'follows', title: 'Follows', value: currentPeriodData.audienceCards?.find(c => c.id === 'follows')?.value || '+380', change: '', vs: '' },
        { id: 'unfollows', title: 'Unfollows', value: currentPeriodData.audienceCards?.find(c => c.id === 'unfollows')?.value || '-96', change: '', vs: '' },
      ],
      viewsByContentType: [
        { type: 'Reels', value: formData.reelsViews, percent: 99.8, color: '#d946ef' },
        { type: 'Stories', value: formData.storiesViews, percent: 1.2, color: '#3f3f46' },
        { type: 'Posts', value: '0', percent: 0, color: '#27272a' },
        { type: 'Live videos', value: '0', percent: 0, color: '#27272a' },
      ],
      interactionsByContentType: [
        { type: 'Reels', value: formData.reelsInteractions, percent: 99.7, color: '#d946ef' },
        { type: 'Stories', value: '1', percent: 0.8, color: '#3f3f46' },
        { type: 'Posts', value: '0', percent: 0, color: '#27272a' },
        { type: 'Live videos', value: '0', percent: 0, color: '#27272a' },
      ],
      profileActivity: [
        { label: 'Profile visits', value: formData.profileVisits },
        { label: 'Bio link taps', value: formData.bioLinkTaps },
        { label: 'Business address taps', value: formData.addressTaps },
      ],
    };

    updatePeriodData(activePeriod, updates);
    updateReelsList(localReels);
    showToast('Dashboard data updated successfully!');
  };

  // Upload photo from Gallery or File Picker
  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert('Please choose an image under 8MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setNewReelImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Add or Update Reel
  const handleSaveReel = () => {
    if (!newReelTitle.trim()) {
      alert('Please enter a caption / title for the reel');
      return;
    }
    const cleanViews = newReelViews.trim() || '6.3K';
    const rawViews = parseInt(cleanViews.replace(/[^0-9]/g, ''), 10) * (cleanViews.toLowerCase().includes('k') ? 1000 : 1);

    if (editingReelId) {
      const updated = localReels.map((r) => {
        if (r.id === editingReelId) {
          return {
            ...r,
            title: newReelTitle,
            views: cleanViews.toUpperCase().includes('K') ? cleanViews : `${cleanViews}`,
            viewsRaw: rawViews || 6300,
            likes: parseInt(newReelLikes, 10) || 0,
            comments: parseInt(newReelComments, 10) || 0,
            shares: parseInt(newReelShares, 10) || 0,
            timeAgo: newReelTimeAgo || '33m',
            image: newReelImage !== undefined ? newReelImage : r.image,
          };
        }
        return r;
      });
      setLocalReels(updated);
      updateReelsList(updated);
      resetReelForm();
      showToast('Reel updated successfully!');
    } else {
      const newReel = {
        id: `reel-${Date.now()}`,
        title: newReelTitle,
        timeAgo: newReelTimeAgo || '33m',
        likes: parseInt(newReelLikes, 10) || 103,
        comments: parseInt(newReelComments, 10) || 0,
        shares: parseInt(newReelShares, 10) || 0,
        views: cleanViews.toUpperCase().includes('K') ? cleanViews : `${cleanViews}`,
        viewsRaw: rawViews || 6300,
        image: newReelImage || null,
        thumbnailBg: '#211822',
      };
      const updated = [newReel, ...localReels];
      setLocalReels(updated);
      updateReelsList(updated);
      resetReelForm();
      showToast('New reel added to content feed!');
    }
  };

  const handleEditReel = (reel) => {
    setEditingReelId(reel.id);
    setNewReelTitle(reel.title);
    setNewReelViews(reel.views);
    setNewReelLikes(String(reel.likes ?? ''));
    setNewReelComments(String(reel.comments ?? '0'));
    setNewReelShares(String(reel.shares ?? '0'));
    setNewReelTimeAgo(reel.timeAgo || '33m');
    setNewReelImage(reel.image || null);
  };

  const resetReelForm = () => {
    setEditingReelId(null);
    setNewReelTitle('');
    setNewReelViews('');
    setNewReelLikes('');
    setNewReelComments('0');
    setNewReelShares('0');
    setNewReelTimeAgo('33m');
    setNewReelImage(null);
  };

  const handleDeleteReel = (id) => {
    const updated = localReels.filter(r => r.id !== id);
    setLocalReels(updated);
    updateReelsList(updated);
    if (editingReelId === id) resetReelForm();
    showToast('Reel removed from feed!');
  };

  const handleLoadViralPreset = () => {
    setFormData({
      views: '612,715',
      viewsChange: '+447,137.2%',
      followers: '295',
      followersChange: '+793.9%',
      netFollowers: '+262',
      viewers: '130,803',
      followerViews: '7',
      nonFollowerViews: '291,816',
      reelsViews: '291K',
      storiesViews: '5',
      reelsInteractions: '27.8K',
      profileVisits: '12',
      bioLinkTaps: '0',
      addressTaps: '0',
    });
    showToast('Loaded 30-Day viral spike preset (612K views)');
  };

  const handleLoad7DayPreset = () => {
    setFormData({
      views: '584,210',
      viewsChange: '+312,450.0%',
      followers: '282',
      followersChange: '+540.2%',
      netFollowers: '+248',
      viewers: '124,650',
      followerViews: '6',
      nonFollowerViews: '284,100',
      reelsViews: '284K',
      storiesViews: '4',
      reelsInteractions: '26.5K',
      profileVisits: '10',
      bioLinkTaps: '0',
      addressTaps: '0',
    });
    showToast('Loaded 7-Day surge preset (584K views)');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0c',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '24px 16px 64px',
    }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          borderBottom: '1px solid #23252e',
          paddingBottom: '16px',
        }}>
          <button
            onClick={onClose || (() => navigate('/'))}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#181920',
              border: '1px solid #27272a',
              color: '#ffffff',
              padding: '8px 14px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '13.5px',
              fontWeight: '600',
            }}
          >
            <ArrowLeft size={18} />
            <span>Live Dashboard</span>
          </button>

          <h1 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>
            Dashboard Data Editor
          </h1>

          <button
            onClick={handleSave}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#d946ef',
              border: 'none',
              color: '#ffffff',
              padding: '8px 16px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '13.5px',
              fontWeight: '700',
              boxShadow: '0 4px 12px rgba(217, 70, 239, 0.3)',
            }}
          >
            <Save size={16} />
            <span>Save & Apply</span>
          </button>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div style={{
            backgroundColor: '#14532d',
            border: '1px solid #22c55e',
            color: '#bbf7d0',
            padding: '10px 16px',
            borderRadius: '10px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            fontWeight: '600',
          }}>
            <CheckCircle2 size={18} color="#22c55e" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Period Selector Tabs */}
        <div style={{
          backgroundColor: '#131418',
          border: '1px solid #23252e',
          borderRadius: '14px',
          padding: '14px 16px',
          marginBottom: '24px',
        }}>
          <div style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '600', marginBottom: '10px' }}>
            Select Time Period To Edit:
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { id: '7d', label: '7 Days (Focus)' },
              { id: '30d', label: '30 Days (Full Spike)' },
              { id: '14d', label: '14 Days' },
              { id: '60d', label: '60 Days' },
              { id: '90d', label: '90 Days' },
            ].map(p => (
              <button
                key={p.id}
                onClick={() => setActivePeriod(p.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '10px',
                  border: activePeriod === p.id ? '1.5px solid #d946ef' : '1px solid #27272a',
                  backgroundColor: activePeriod === p.id ? '#2e1035' : '#181920',
                  color: activePeriod === p.id ? '#f5d0fe' : '#94a3b8',
                  fontSize: '13px',
                  fontWeight: activePeriod === p.id ? '700' : '500',
                  cursor: 'pointer',
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Quick Presets */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={handleLoad7DayPreset}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#1e1b2e',
                border: '1px solid #4338ca',
                color: '#c7d2fe',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              <Sparkles size={14} />
              <span>Load 7-Days Focus Surge (584K Views)</span>
            </button>

            <button
              onClick={handleLoadViralPreset}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#2e1035',
                border: '1px solid #a21caf',
                color: '#f5d0fe',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              <Sparkles size={14} />
              <span>Load Video 30-Day Spike (612K Views)</span>
            </button>

            <button
              onClick={resetToDefault}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#1c1e24',
                border: '1px solid #3f3f46',
                color: '#a1a1aa',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Section 1: Core Performance Numbers */}
        <div style={{
          backgroundColor: '#131418',
          border: '1px solid #23252e',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#f1f5f9' }}>
            Core Metrics ({currentPeriodData.timePeriodLabel})
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Total Views
              </label>
              <input
                type="text"
                name="views"
                value={formData.views}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: '600',
                }}
              />
              <span style={{ fontSize: '11px', color: '#64748b', marginTop: '4px', display: 'block' }}>
                Graph scales automatically to this view growth!
              </span>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Views % Change
              </label>
              <input
                type="text"
                name="viewsChange"
                value={formData.viewsChange}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#22c55e',
                  fontSize: '15px',
                  fontWeight: '600',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Viewers (Unique Accounts)
              </label>
              <input
                type="text"
                name="viewers"
                value={formData.viewers}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: '600',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Followers Count
              </label>
              <input
                type="text"
                name="followers"
                value={formData.followers}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: '600',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Net Followers
              </label>
              <input
                type="text"
                name="netFollowers"
                value={formData.netFollowers}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: '600',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Non-Follower Views
              </label>
              <input
                type="text"
                name="nonFollowerViews"
                value={formData.nonFollowerViews}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: '600',
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Content Breakdown & Profile Activity */}
        <div style={{
          backgroundColor: '#131418',
          border: '1px solid #23252e',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#f1f5f9' }}>
            Content Breakdown & Profile Activity
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Reels Views
              </label>
              <input
                type="text"
                name="reelsViews"
                value={formData.reelsViews}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#d946ef',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Reels Interactions
              </label>
              <input
                type="text"
                name="reelsInteractions"
                value={formData.reelsInteractions}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#d946ef',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>
                Profile Visits
              </label>
              <input
                type="text"
                name="profileVisits"
                value={formData.profileVisits}
                onChange={handleFieldChange}
                style={{
                  width: '100%',
                  backgroundColor: '#1c1e24',
                  border: '1px solid #2e323e',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  color: '#ffffff',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Reels Feed Manager with Gallery Image Upload */}
        <div style={{
          backgroundColor: '#131418',
          border: '1px solid #23252e',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#f1f5f9', margin: 0 }}>
                Content Tab - Reels Feed Manager ({localReels.length} items)
              </h2>
              <p style={{ fontSize: '12px', color: '#94a3b8', margin: '4px 0 0' }}>
                Upload photos directly from your phone/PC gallery and customize title, views, likes, comments, and shares.
              </p>
            </div>
          </div>

          {/* Reel Creator / Editor Box */}
          <div style={{
            backgroundColor: '#1a1c24',
            border: editingReelId ? '1.5px solid #d946ef' : '1px dashed #3b3f4f',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px'
            }}>
              <span style={{ fontSize: '13.5px', fontWeight: '700', color: editingReelId ? '#f5d0fe' : '#e2e8f0' }}>
                {editingReelId ? '✏️ Edit Reel Details' : '➕ Add a New Reel to Dashboard'}
              </span>
              {editingReelId && (
                <button
                  onClick={resetReelForm}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <X size={14} /> Cancel Edit
                </button>
              )}
            </div>

            {/* Gallery Image Upload Area */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              backgroundColor: '#111216',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid #252833',
              marginBottom: '14px',
            }}>
              {/* Thumbnail Preview or Placeholder */}
              <div style={{
                width: '54px',
                height: '80px',
                borderRadius: '8px',
                backgroundColor: '#1e1c24',
                overflow: 'hidden',
                flexShrink: 0,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}>
                {newReelImage ? (
                  <img
                    src={newReelImage}
                    alt="Reel preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#64748b' }}>
                    <ImageIcon size={20} />
                    <span style={{ fontSize: '9px', marginTop: '4px' }}>No photo</span>
                  </div>
                )}
              </div>

              {/* Upload Controls */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#f1f5f9', marginBottom: '4px' }}>
                  Reel Cover Photo (Gallery Upload)
                </div>
                <div style={{ fontSize: '11.5px', color: '#94a3b8', marginBottom: '8px' }}>
                  Choose an image file from your device gallery. It will appear on the Content tab reel card.
                </div>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <label
                    htmlFor="gallery-image-upload"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#272932',
                      border: '1px solid #475569',
                      color: '#ffffff',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s ease',
                    }}
                  >
                    <Upload size={13} />
                    <span>{newReelImage ? 'Change Image from Gallery' : 'Upload from Gallery'}</span>
                  </label>
                  <input
                    type="file"
                    id="gallery-image-upload"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />

                  {newReelImage && (
                    <button
                      type="button"
                      onClick={() => setNewReelImage(null)}
                      style={{
                        background: 'none',
                        border: '1px solid #3f4452',
                        color: '#ef4444',
                        padding: '6px 10px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        cursor: 'pointer',
                      }}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Inputs: Title, Views, Likes, Comments, Shares, Time */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '10px', marginBottom: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '4px', fontWeight: '500' }}>
                  Caption / Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Stronger body. Smarter training. ..."
                  value={newReelTitle}
                  onChange={(e) => setNewReelTitle(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: '#121318',
                    border: '1px solid #2e323e',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    color: '#fff',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '4px', fontWeight: '500' }}>
                  Views Count
                </label>
                <input
                  type="text"
                  placeholder="e.g. 6.3K or 10.6K"
                  value={newReelViews}
                  onChange={(e) => setNewReelViews(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: '#121318',
                    border: '1px solid #2e323e',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    color: '#fff',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '4px', fontWeight: '500' }}>
                  Time Ago
                </label>
                <input
                  type="text"
                  placeholder="e.g. 33m or 21h"
                  value={newReelTimeAgo}
                  onChange={(e) => setNewReelTimeAgo(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: '#121318',
                    border: '1px solid #2e323e',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    color: '#fff',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '4px', fontWeight: '500' }}>
                  Likes (♡)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 103 or 200"
                  value={newReelLikes}
                  onChange={(e) => setNewReelLikes(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: '#121318',
                    border: '1px solid #2e323e',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    color: '#fff',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '4px', fontWeight: '500' }}>
                  Comments (💬)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 0"
                  value={newReelComments}
                  onChange={(e) => setNewReelComments(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: '#121318',
                    border: '1px solid #2e323e',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    color: '#fff',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '4px', fontWeight: '500' }}>
                  Shares (✈)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 0"
                  value={newReelShares}
                  onChange={(e) => setNewReelShares(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: '#121318',
                    border: '1px solid #2e323e',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    color: '#fff',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={handleSaveReel}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: editingReelId ? '#d946ef' : '#272932',
                  border: editingReelId ? 'none' : '1px solid #475569',
                  color: '#fff',
                  padding: '8px 18px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: editingReelId ? '0 4px 12px rgba(217, 70, 239, 0.4)' : 'none',
                }}
              >
                {editingReelId ? <Save size={15} /> : <Plus size={15} />}
                <span>{editingReelId ? 'Update Reel in Feed' : 'Add Reel to Feed'}</span>
              </button>

              {editingReelId && (
                <button
                  type="button"
                  onClick={resetReelForm}
                  style={{
                    backgroundColor: '#181920',
                    border: '1px solid #2e323e',
                    color: '#94a3b8',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {/* List of existing reels with Edit and Delete options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '380px', overflowY: 'auto' }}>
            {localReels.map((reel) => (
              <div
                key={reel.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: editingReelId === reel.id ? '#2e1035' : '#181920',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  border: editingReelId === reel.id ? '1px solid #d946ef' : '1px solid #23252e',
                  transition: 'background-color 0.15s ease',
                }}
              >
                {/* Reel mini thumbnail */}
                <div style={{
                  width: '36px',
                  height: '52px',
                  borderRadius: '6px',
                  backgroundColor: '#121318',
                  overflow: 'hidden',
                  flexShrink: 0,
                  marginRight: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {reel.image ? (
                    <img src={reel.image} alt={reel.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <ImageIcon size={14} color="#64748b" />
                  )}
                </div>

                <div style={{ flex: 1, minWidth: 0, paddingRight: '12px' }}>
                  <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: '500', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {reel.title}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
                    {reel.timeAgo} • ♡ {reel.likes} • 💬 {reel.comments || 0} • ✈ {reel.shares || 0}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#d946ef', minWidth: '45px', textAlign: 'right' }}>
                    {reel.views}
                  </span>

                  {/* Edit button */}
                  <button
                    onClick={() => handleEditReel(reel)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#38bdf8',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    title="Edit reel"
                  >
                    <Edit2 size={15} />
                  </button>

                  {/* Delete button */}
                  <button
                    onClick={() => handleDeleteReel(reel.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ef4444',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    title="Delete reel"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Save & View live dashboard Button */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '12px 20px',
              backgroundColor: '#1c1e24',
              border: '1px solid #2e323e',
              color: '#ffffff',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
            }}
          >
            Cancel & Return
          </button>

          <button
            onClick={(e) => {
              handleSave(e);
              setTimeout(() => navigate('/'), 600);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#d946ef',
              border: 'none',
              color: '#ffffff',
              padding: '12px 28px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '700',
              boxShadow: '0 6px 20px rgba(217, 70, 239, 0.4)',
            }}
          >
            <Save size={18} />
            <span>Save & Open Live Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardFormPage;
