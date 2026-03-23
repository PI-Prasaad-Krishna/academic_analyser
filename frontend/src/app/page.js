"use client";

import React, { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import UploadData from '@/components/UploadData';
import ManualEntry from '@/components/ManualEntry';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navButton = (tab, label) => {
    const isActive = activeTab === tab;
    return (
      <button 
        onClick={() => setActiveTab(tab)}
        style={{ 
          padding: '8px 12px', borderRadius: '6px', 
          background: isActive ? '#1A1A1A' : 'transparent', 
          color: isActive ? 'var(--primary)' : 'var(--text-muted)', 
          border: '1px solid transparent', 
          cursor: 'pointer', textAlign: 'left', fontWeight: 500, 
          fontSize: '0.85rem', 
          transition: 'all 0.1s' 
        }} 
        onMouseEnter={(e)=>{if(!isActive) e.target.style.color='var(--primary)'}} 
        onMouseLeave={(e)=>{if(!isActive) e.target.style.color='var(--text-muted)'}}
      >
        {label}
      </button>
    );
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', background: 'var(--bg-dark)' }}>
      {/* Sleek, minimalist Sidebar */}
      <aside style={{ width: '240px', borderRight: '1px solid var(--panel-border)', padding: '32px 16px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 12px', marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', background: 'var(--primary)', borderRadius: '4px' }}></div>
            <h2 className="heading-bold" style={{ fontSize: '1.1rem', margin: 0 }}>Nexus Analytics</h2>
          </div>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 12px', marginBottom: '8px', fontWeight: 600 }}>Application</p>
          {navButton('dashboard', 'Overview Dashboard')}
          
          <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 12px', marginTop: '24px', marginBottom: '8px', fontWeight: 600 }}>Data Operations</p>
          {navButton('upload', 'Import CSV Data')}
          {navButton('manual', 'Manual Entry')}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '48px 64px', overflowY: 'auto' }}>
        <header style={{ marginBottom: '48px', borderBottom: '1px solid var(--panel-border)', paddingBottom: '24px' }}>
          <h1 className="heading-bold" style={{ fontSize: '1.8rem', marginBottom: '4px' }}>
            {activeTab === 'dashboard' ? 'Performance Overview' : activeTab === 'upload' ? 'Import Data' : 'Add Student Profile'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {activeTab === 'dashboard' ? 'Analytical breakdown of student datasets.' : 
             activeTab === 'upload' ? 'Upload comprehensive records to the database.' : 
             'Manually orchestrate specific student profiles.'}
          </p>
        </header>
        
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'upload' && <UploadData />}
        {activeTab === 'manual' && <ManualEntry />}
      </main>
    </div>
  );
}
