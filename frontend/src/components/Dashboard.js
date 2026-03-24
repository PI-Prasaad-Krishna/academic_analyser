"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  ComposedChart, Scatter, Line, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  AreaChart, Area 
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="saas-panel" style={{ padding: '12px 16px', background: '#111', zIndex: 1000 }}>
        <p style={{ color: '#aaa', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>{label || 'Metric'}</p>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '4px 0' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: entry.color || '#fff' }} />
            <span style={{ color: '#EDEDED', fontSize: '0.9rem', fontWeight: 500 }}>{entry.name}:</span> 
            <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600, marginLeft: 'auto' }}>
              {typeof entry.value === 'number' && !Number.isInteger(entry.value) ? entry.value.toFixed(1) : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/dashboard-data')
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div style={{ display: 'flex', gap: '12px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
      <div style={{ width: '16px', height: '16px', border: '2px solid #333', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      Fetching intelligence cluster...
    </div>
  );
  
  if (!data || data.error) return (
    <div className="saas-panel" style={{ padding: '24px', color: 'var(--danger)', borderColor: '#330000' }}>
      <p style={{ fontWeight: 500 }}>Database Error</p>
      <p style={{ fontSize: '0.85rem', color: '#aa0000', marginTop: '4px' }}>Unable to fetch metrics from the backend engine.</p>
    </div>
  );

  const sortedScatter = [...data.scatter_data].sort((a, b) => a.Study_Hours_per_Day - b.Study_Hours_per_Day);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* High-Impact Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        <div className="saas-panel" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Cohort Size</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
            <h3 className="heading-mono" style={{ fontSize: '2.5rem', fontWeight: 400, color: '#fff' }}>{data.summary.total_students}</h3>
            <span style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 500 }}>Active</span>
          </div>
        </div>
        <div className="saas-panel" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Mean Efficacy (GPA)</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
            <h3 className="heading-mono" style={{ fontSize: '2.5rem', fontWeight: 400, color: '#fff' }}>{data.summary.average_gpa}</h3>
            <span style={{ color: '#555', fontSize: '0.85rem' }}>/ 10.0</span>
          </div>
        </div>
        <div className="saas-panel" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Base Attendance</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
            <h3 className="heading-mono" style={{ fontSize: '2.5rem', fontWeight: 400, color: '#fff' }}>{data.summary.average_attendance}%</h3>
          </div>
        </div>
        <div className="saas-panel" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Model Predictability</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
            <h3 className="heading-mono" style={{ fontSize: '2.5rem', fontWeight: 400, color: '#fff' }}>{data.predictive_metrics ? data.predictive_metrics.r2_score : 0}%</h3>
            <span style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>R²</span>
          </div>
        </div>
      </div>

      {/* The 4 Advanced Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* Chart 1: Study Efficacy Curve (Scatter + Line) */}
        <div className="saas-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '32px' }}>
            <h3 className="heading-bold" style={{ fontSize: '1rem', color: '#fff' }}>Academic Efficacy Curve</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Performance mapping of Grade Point Average against daily study dedication.</p>
          </div>
          <div style={{ flex: 1, minHeight: '350px', width: '100%', marginLeft: '-15px' }}>
            <ResponsiveContainer>
              <ComposedChart data={sortedScatter} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="Study_Hours_per_Day" type="number" name="Study Hours" domain={['dataMin', 'dataMax']} stroke="#444" tick={{fill: '#888', fontSize: 12}} tickFormatter={(v)=>v+'h'} axisLine={false} tickLine={false} />
                <YAxis stroke="#444" domain={[0, 10]} tick={{fill: '#888', fontSize: 12}} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: '#333' }} />
                <Scatter name="GPA" dataKey="GPA" fill="#FFFFFF" fillOpacity={0.6} />
                <Line type="monotone" dataKey="GPA" stroke="var(--accent)" strokeWidth={2} dot={false} activeDot={false} opacity={0.3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Spider Radar Matrix */}
        <div className="saas-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '32px' }}>
            <h3 className="heading-bold" style={{ fontSize: '1rem', color: '#fff' }}>Behavioral Efficacy Mapping</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Habit profiles comparison (Top Performers vs Struggling).</p>
          </div>
          <div style={{ flex: 1, minHeight: '350px', width: '100%' }}>
            <ResponsiveContainer>
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data.radar_data}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="attribute" tick={{ fill: '#888', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Radar name="Top Performers (GPA 8.5+)" dataKey="Top" stroke="#FFFFFF" fill="#FFFFFF" fillOpacity={0.15} />
                <Radar name="Struggling (GPA < 6.5)" dataKey="Struggling" stroke="#0070F3" fill="#0070F3" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Engagement Area Curve */}
        <div className="saas-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '32px' }}>
            <h3 className="heading-bold" style={{ fontSize: '1rem', color: '#fff' }}>Engagement & Output Synthesis</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Class attendance volume directly plotted against assignment completion variance.</p>
          </div>
          <div style={{ flex: 1, minHeight: '300px', width: '100%', marginLeft: '-15px' }}>
            <ResponsiveContainer>
              <AreaChart data={data.area_sample} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="colorAttend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAssign" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0070F3" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0070F3" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="Student_ID" tick={false} stroke="#444" axisLine={false} tickLine={false} />
                <YAxis stroke="#444" domain={[0, 100]} tick={{fill: '#888', fontSize: 12}} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: '#333' }} />
                <Area type="monotone" name="Attendance %" dataKey="Attendance_%" stroke="#FFFFFF" fillOpacity={1} fill="url(#colorAttend)" />
                <Area type="monotone" name="Assignments %" dataKey="Assignments_Completed_%" stroke="#0070F3" fillOpacity={1} fill="url(#colorAssign)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Demographic Split Stacked Bar */}
        <div className="saas-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '32px' }}>
            <h3 className="heading-bold" style={{ fontSize: '1rem', color: '#fff' }}>Demographic Score Split</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Relative Midterm vs Final term distributions across demographic clusters.</p>
          </div>
          <div style={{ flex: 1, minHeight: '300px', width: '100%', marginLeft: '-15px' }}>
            <ResponsiveContainer>
              <BarChart data={data.gender_split} margin={{ top: 10, right: 10, bottom: 0, left: 0 }} barCategoryGap="40%">
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="gender" stroke="#444" tick={{fill: '#888', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis stroke="#444" domain={[0, 100]} tick={{fill: '#888', fontSize: 12}} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: '#111' }} />
                <Bar name="Midterm Average" dataKey="Midterm" stackId="a" fill="#333333" barSize={60} />
                <Bar name="Final Average" dataKey="Final" stackId="a" fill="#0070F3" radius={[4, 4, 0, 0]} barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Chart 5: Predictive Modeling Regression Line/Scatter */}
      <div className="saas-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '32px' }}>
          <h3 className="heading-bold" style={{ fontSize: '1rem', color: '#fff' }}>Multi-Variate GPA Prediction</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Scikit-Learn Linear Regression: Actual GPA metrics mapped against algorithmic predictions.</p>
        </div>
        <div style={{ flex: 1, minHeight: '350px', width: '100%', marginLeft: '-15px' }}>
          {data.predictions_sample && data.predictions_sample.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={data.predictions_sample} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="id" stroke="#444" tick={false} axisLine={false} tickLine={false} />
                <YAxis stroke="#444" domain={[0, 10]} tick={{fill: '#888', fontSize: 12}} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: '#111' }} />
                <Scatter name="Predicted GPA" dataKey="Predicted" fill="#0070F3" fillOpacity={0.8} />
                <Line type="monotone" name="Actual GPA" dataKey="Actual" stroke="#FFFFFF" strokeWidth={2} dot={false} activeDot={false} opacity={0.6} />
              </ComposedChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#888' }}>
              <p>Initializing Predictive Matrix... (Awaiting Data)</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
