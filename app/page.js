'use client';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import ChartSection from './components/ChartSection';
import DeliveryTracking from './components/DeliveryTracking';
import OrdersTable from './components/OrdersTable';

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      
      <div className="main-content">
        {/* Header with Search and User Profile */}
        <Header />
        
        {/* Page Title */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>Dashboard</h1>
        </div>
        
        {/* Stats Cards */}
      <div className="stats-grid">
        <StatsCard 
          title="Total Orders" 
          value="2400" 
          type="orders"
        />
        <StatsCard 
          title="Revenue" 
          value="$240.00" 
          type="revenue"
        />
        <StatsCard 
          title="Active Deliveries" 
          value="450" 
          type="deliveries"
        />
        <StatsCard 
          title="New Customers" 
          value="720" 
          type="customers"
        />
      </div>
        
        {/* Charts Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
          <ChartSection />
          <DeliveryTracking />
        </div>
        
        {/* Orders Table */}
        <OrdersTable />
      </div>
    </div>
  );
}