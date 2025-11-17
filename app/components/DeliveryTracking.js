'use client';

import { useState, useEffect } from 'react';

export default function DeliveryTracking() {
  const [activeDeliveries, setActiveDeliveries] = useState([]);

  // Mock data for active deliveries
  useEffect(() => {
    const deliveries = [
      { id: 1, driver: 'John D.', location: 'Downtown', eta: '15 min', status: 'on-time' },
      { id: 2, driver: 'Sarah M.', location: 'West District', eta: '8 min', status: 'on-time' },
      { id: 3, driver: 'Mike R.', location: 'East Side', eta: '22 min', status: 'delayed' },
      { id: 4, driver: 'Lisa T.', location: 'North Quarter', eta: '5 min', status: 'on-time' },
      { id: 5, driver: 'Alex K.', location: 'South End', eta: '18 min', status: 'on-time' }
    ];
    setActiveDeliveries(deliveries);
  }, []);

  const getStatusColor = (status) => {
    return status === 'on-time' ? '#10b981' : '#ef4444';
  };

  const getStatusText = (status) => {
    return status === 'on-time' ? 'On Time' : 'Delayed';
  };

  return (
    <div className="chart-section">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '20px' 
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>
          Live Delivery Tracking
        </h2>
        <div style={{ 
          fontSize: '14px', 
          color: '#64748b',
          backgroundColor: '#f8fafc',
          padding: '4px 12px',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          fontWeight: '500'
        }}>
          Last Month
        </div>
      </div>
      
      {/* Map Container with Background Image */}
      <div style={{ 
        position: 'relative',
        height: '300px', 
        backgroundImage: 'url("/images/live_delivery_tracking.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
        marginBottom: '20px'
      }}>
        {/* Overlay for better readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)',
          borderRadius: '12px'
        }}></div>

        {/* Delivery Markers (Simulated) */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '25%',
          transform: 'translate(-50%, -50%)'
        }}>
          <div style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
            animation: 'pulse 2s infinite'
          }}></div>
        </div>

        <div style={{
          position: 'absolute',
          top: '45%',
          left: '60%',
          transform: 'translate(-50%, -50%)'
        }}>
          <div style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
            animation: 'pulse 2s infinite'
          }}></div>
        </div>

        <div style={{
          position: 'absolute',
          top: '65%',
          left: '40%',
          transform: 'translate(-50%, -50%)'
        }}>
          <div style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#ef4444',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)',
            animation: 'pulse 2s infinite'
          }}></div>
        </div>

        <div style={{
          position: 'absolute',
          top: '55%',
          left: '75%',
          transform: 'translate(-50%, -50%)'
        }}>
          <div style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
            animation: 'pulse 2s infinite'
          }}></div>
        </div>

        <div style={{
          position: 'absolute',
          top: '75%',
          left: '20%',
          transform: 'translate(-50%, -50%)'
        }}>
          <div style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
            animation: 'pulse 2s infinite'
          }}></div>
        </div>

        {/* Map Overlay Info */}
        <div style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '12px 16px',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>
            Active Deliveries
          </div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e293b' }}>
            {activeDeliveries.length}
          </div>
        </div>

        {/* Legend */}
        <div style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          fontSize: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%' }}></div>
            <span style={{ color: '#374151' }}>On Time</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%' }}></div>
            <span style={{ color: '#374151' }}>Delayed</span>
          </div>
        </div>
      </div>

      {/* Active Deliveries List */}
      <div>
        <h3 style={{ 
          fontSize: '14px', 
          fontWeight: '600', 
          color: '#1e293b',
          marginBottom: '16px'
        }}>
          Active Deliveries
        </h3>
        
        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
          {activeDeliveries.map((delivery) => (
            <div
              key={delivery.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
                marginBottom: '8px',
                border: '1px solid #e2e8f0',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f1f5f9';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: getStatusColor(delivery.status),
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite'
                }}></div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>
                    {delivery.driver}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    {delivery.location}
                  </div>
                </div>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: '600', 
                  color: getStatusColor(delivery.status) 
                }}>
                  {delivery.eta}
                </div>
                <div style={{ 
                  fontSize: '11px', 
                  color: '#64748b',
                  textTransform: 'uppercase',
                  fontWeight: '500'
                }}>
                  {getStatusText(delivery.status)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.7;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}