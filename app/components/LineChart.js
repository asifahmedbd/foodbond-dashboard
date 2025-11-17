'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, ComposedChart } from 'recharts';

export default function RevenueLineChart() {
  const [activeMetric, setActiveMetric] = useState('revenue');

  // Sample data for 2025 with realistic growth
  const data = [
    { month: 'Jan', revenue: 18500, orders: 1250, customers: 480, target: 20000 },
    { month: 'Feb', revenue: 22000, orders: 1480, customers: 520, target: 22000 },
    { month: 'Mar', revenue: 24500, orders: 1620, customers: 580, target: 24000 },
    { month: 'Apr', revenue: 26800, orders: 1780, customers: 620, target: 26000 },
    { month: 'May', revenue: 29200, orders: 1950, customers: 680, target: 28000 },
    { month: 'Jun', revenue: 31800, orders: 2120, customers: 730, target: 30000 },
    { month: 'Jul', revenue: 34500, orders: 2300, customers: 790, target: 32000 },
    { month: 'Aug', revenue: 37800, orders: 2520, customers: 850, target: 35000 },
    { month: 'Sep', revenue: 40500, orders: 2700, customers: 910, target: 38000 },
    { month: 'Oct', revenue: 43800, orders: 2920, customers: 970, target: 41000 },
    { month: 'Nov', revenue: 47200, orders: 3150, customers: 1040, target: 44000 },
    { month: 'Dec', revenue: 51200, orders: 3410, customers: 1120, target: 48000 }
  ];

  const getChartConfig = () => {
    const configs = {
      revenue: {
        dataKey: 'revenue',
        stroke: '#8b5cf6',
        fill: 'url(#revenueGradient)',
        name: 'Revenue',
        formatter: (value) => `$${(value / 1000).toFixed(0)}k`,
        yAxisLabel: 'Revenue ($)'
      },
      orders: {
        dataKey: 'orders',
        stroke: '#10b981',
        fill: 'url(#ordersGradient)',
        name: 'Orders',
        formatter: (value) => value.toLocaleString(),
        yAxisLabel: 'Orders'
      },
      customers: {
        dataKey: 'customers',
        stroke: '#f59e0b',
        fill: 'url(#customersGradient)',
        name: 'New Customers',
        formatter: (value) => value.toLocaleString(),
        yAxisLabel: 'Customers'
      }
    };
    return configs[activeMetric];
  };

  const config = getChartConfig();

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'white',
          padding: '12px',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <p style={{ fontWeight: '600', marginBottom: '8px', color: '#1e293b' }}>
            {label} 2025
          </p>
          {payload.map((entry, index) => (
            <p key={index} style={{ 
              color: entry.color,
              fontSize: '14px',
              margin: '4px 0'
            }}>
              {entry.name}: <strong>
                {entry.name === 'Revenue' ? `$${entry.value.toLocaleString()}` : entry.value.toLocaleString()}
              </strong>
            </p>
          ))}
          <p style={{ color: '#94a3b8', fontSize: '12px', marginTop: '8px' }}>
            Target: ${payload[0]?.payload.target.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      {/* Metric Selector */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '24px',
        flexWrap: 'wrap'
      }}>
        {[
          { key: 'revenue', label: 'Revenue', color: '#8b5cf6' },
          { key: 'orders', label: 'Orders', color: '#10b981' },
          { key: 'customers', label: 'New Customers', color: '#f59e0b' }
        ].map((metric) => (
          <button
            key={metric.key}
            onClick={() => setActiveMetric(metric.key)}
            style={{
              padding: '8px 16px',
              border: `1px solid ${activeMetric === metric.key ? metric.color : '#e2e8f0'}`,
              borderRadius: '20px',
              backgroundColor: activeMetric === metric.key ? metric.color : 'white',
              color: activeMetric === metric.key ? 'white' : '#64748b',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: activeMetric === metric.key ? 'white' : metric.color
            }}></div>
            {metric.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div style={{ width: '100%', height: '400px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="customersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#f1f5f9" 
              vertical={false}
            />
            
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickFormatter={config.formatter}
              width={60}
            />
            
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={8}
              formatter={(value) => <span style={{ color: '#64748b', fontSize: '12px' }}>{value}</span>}
            />
            
            {/* Main metric area */}
            <Area
              type="monotone"
              dataKey={config.dataKey}
              stroke={config.stroke}
              fill={config.fill}
              strokeWidth={3}
              dot={{ fill: config.stroke, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: config.stroke }}
              name={config.name}
            />
            
            {/* Target line */}
            <Line
              type="monotone"
              dataKey="target"
              stroke="#94a3b8"
              strokeWidth={1}
              strokeDasharray="5 5"
              dot={false}
              name="Target"
              opacity={0.6}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Statistics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        marginTop: '24px',
        padding: '16px',
        backgroundColor: '#f8fafc',
        borderRadius: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
            Total {config.name} 2025
          </div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b' }}>
            {activeMetric === 'revenue' 
              ? `$${data.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}`
              : data.reduce((sum, item) => sum + item[activeMetric], 0).toLocaleString()
            }
          </div>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
            Average Monthly
          </div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b' }}>
            {activeMetric === 'revenue' 
              ? `$${Math.round(data.reduce((sum, item) => sum + item.revenue, 0) / 12).toLocaleString()}`
              : Math.round(data.reduce((sum, item) => sum + item[activeMetric], 0) / 12).toLocaleString()
            }
          </div>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
            Growth Rate
          </div>
          <div style={{ 
            fontSize: '18px', 
            fontWeight: 'bold', 
            color: '#10b981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
            {activeMetric === 'revenue' ? '42.5%' : activeMetric === 'orders' ? '38.2%' : '40.8%'}
          </div>
        </div>
      </div>
    </div>
  );
}