"use client";
import React, { useState } from 'react';
import axios from 'axios';
import { UploadCloud, CheckCircle, AlertTriangle } from 'lucide-react';

export default function UploadData() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, uploading, success, error
  const [message, setMessage] = useState('');

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setStatus('uploading');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.status === 'success') {
        setStatus('success');
        setMessage(res.data.message);
      } else {
        setStatus('error');
        setMessage(res.data.error);
      }
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.error || err.message || "Failed to upload");
    }
  };

  return (
    <div className="saas-panel" style={{ padding: '40px', maxWidth: '800px' }}>
      <h2 className="heading-bold" style={{ fontSize: '1.4rem', marginBottom: '8px', color: '#fff' }}>Import Dataset</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.9rem' }}>Upload a CSV file containing standardized academic records to synchronize the engine.</p>
      
      <div 
        onDragOver={(e) => e.preventDefault()} 
        onDrop={handleDrop}
        style={{
          border: '1px dashed var(--panel-border)',
          borderRadius: '8px', padding: '60px 40px', textAlign: 'center',
          background: file ? '#111' : '#050505', cursor: 'pointer', transition: 'all 0.2s',
          ...(file ? { borderColor: 'var(--text-muted)' } : {})
        }}
        onMouseEnter={(e)=>e.target.style.borderColor='#333'}
        onMouseLeave={(e)=>e.target.style.borderColor={file} ? '#555' : 'var(--panel-border)'}
        onClick={() => document.getElementById('file-upload').click()}
      >
        <UploadCloud size={32} color={file ? '#fff' : 'var(--text-muted)'} style={{ marginBottom: '16px' }} />
        <h3 style={{ fontSize: '1rem', color: file ? '#fff' : 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>
          {file ? file.name : "Select or drop CSV file"}
        </h3>
        <p style={{ color: '#555', fontSize: '0.85rem' }}>Strictly formatted standard schema only.</p>
        <input type="file" id="file-upload" accept=".csv" style={{ display: 'none' }} onChange={(e) => setFile(e.target.files[0])} />
      </div>

      <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--panel-border)', paddingTop: '24px' }}>
        <div>
          {status === 'success' && <div style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}><CheckCircle size={16} /> {message}</div>}
          {status === 'error' && <div style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}><AlertTriangle size={16} /> {message}</div>}
        </div>
        
        <button 
          className="btn-primary"
          onClick={(e) => { e.stopPropagation(); handleUpload(); }}
          disabled={!file || status === 'uploading'}
          style={{
            padding: '10px 24px', borderRadius: '6px', 
            cursor: (!file || status === 'uploading') ? 'not-allowed' : 'pointer', fontSize: '0.9rem',
            opacity: (!file || status === 'uploading') ? 0.5 : 1
          }}
        >
          {status === 'uploading' ? 'Synchronizing...' : 'Run Integration'}
        </button>
      </div>
    </div>
  );
}
