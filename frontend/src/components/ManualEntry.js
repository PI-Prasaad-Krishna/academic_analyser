"use client";
import React, { useState } from 'react';
import axios from 'axios';
import { UserPlus, CheckCircle, AlertTriangle } from 'lucide-react';

export default function ManualEntry() {
  const [formData, setFormData] = useState({
    Student_ID: '', Age: '', Gender: 'Female', Study_Hours_per_Day: '', 
    Sleep_Hours: '', Attendance: '', Assignments_Completed: '', 
    Midterm_Score: '', Final_Score: '', Stress_Level: '', Social_Media_Hours: '', GPA: ''
  });
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => form.append(key, value));
    
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/add-student', form);
      if (res.data.status === 'success') {
        setStatus('success');
        setMessage(res.data.message);
        setFormData({Student_ID: '', Age: '', Gender: 'Female', Study_Hours_per_Day: '', Sleep_Hours: '', Attendance: '', Assignments_Completed: '', Midterm_Score: '', Final_Score: '', Stress_Level: '', Social_Media_Hours: '', GPA: ''}); // reset
      } else {
        setStatus('error');
        setMessage(res.data.error);
      }
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Error saving student');
    }
  };

  const InputField = ({ label, name, type="text", placeholder, step }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
      <input 
        type={type} name={name} value={formData[name]} onChange={handleChange} placeholder={placeholder} required step={step}
        style={{ padding: '10px 12px', borderRadius: '6px', background: '#050505', border: '1px solid var(--panel-border)', color: 'white', outline: 'none', transition: 'border-color 0.2s', fontSize: '0.9rem' }}
        onFocus={(e) => e.target.style.borderColor = '#555'}
        onBlur={(e) => e.target.style.borderColor = 'var(--panel-border)'}
      />
    </div>
  );

  return (
    <div className="saas-panel" style={{ padding: '40px', maxWidth: '800px' }}>
      <h2 className="heading-bold" style={{ fontSize: '1.4rem', marginBottom: '8px', color: '#fff' }}>Profile Configuration</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.9rem' }}>Manually interface a single record into the analytics pipeline.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <InputField label="Student ID" name="Student_ID" placeholder="S001" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Gender</label>
          <select name="Gender" value={formData.Gender} onChange={handleChange} 
            style={{ padding: '10px 12px', borderRadius: '6px', background: '#050505', border: '1px solid var(--panel-border)', color: 'white', outline: 'none', fontSize: '0.9rem', appearance: 'none' }}>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>
        </div>
        
        <InputField label="Age" name="Age" type="number" placeholder="20" />
        <InputField label="GPA (out of 10.0)" name="GPA" type="number" step="0.1" placeholder="8.5" />
        <InputField label="Study (Hrs/Day)" name="Study_Hours_per_Day" type="number" step="0.1" placeholder="4.5" />
        <InputField label="Sleep (Hrs/Day)" name="Sleep_Hours" type="number" step="0.1" placeholder="7.5" />
        <InputField label="Attendance %" name="Attendance" type="number" step="0.1" placeholder="95.0" />
        <InputField label="Assignments %" name="Assignments_Completed" type="number" step="0.1" placeholder="100.0" />
        <InputField label="Midterm Exam" name="Midterm_Score" type="number" step="0.1" placeholder="85.5" />
        <InputField label="Final Exam" name="Final_Score" type="number" step="0.1" placeholder="92.0" />
        <InputField label="Stress Factor" name="Stress_Level" type="number" placeholder="5" />
        <InputField label="Social Media (Hrs)" name="Social_Media_Hours" type="number" step="0.1" placeholder="2.5" />

        <div style={{ gridColumn: '1 / -1', marginTop: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--panel-border)', paddingTop: '24px' }}>
          <div>
            {status === 'success' && <div style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}><CheckCircle size={16} /> {message}</div>}
            {status === 'error' && <div style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}><AlertTriangle size={16} /> {message}</div>}
          </div>
          <button type="submit" disabled={status === 'submitting'} className="btn-primary"
            style={{ padding: '10px 24px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.9rem' }}>
            {status === 'submitting' ? 'Deploying...' : 'Save Configuration'}
          </button>
        </div>
      </form>
    </div>
  );
}
