'use client';

import RevenueLineChart from './LineChart';

export default function ChartSection() {
  return (
    <div className="chart-section">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        marginBottom: '8px'
      }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '4px' }}>
            Order & Sales Overview
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b' }}>
            Monthly performance metrics for 2025
          </p>
        </div>
        <div style={{ 
          fontSize: '14px', 
          color: '#64748b',
          backgroundColor: '#f8fafc',
          padding: '6px 12px',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          fontWeight: '500'
        }}>
          2025 Fiscal Year
        </div>
      </div>
      
      {/* Enhanced Line Chart */}
      <RevenueLineChart />
    </div>
  );
}