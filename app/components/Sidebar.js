'use client';

import { useState } from 'react';

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [hoveredItem, setHoveredItem] = useState(null);

  const menuItems = [
    'Dashboard',
    'Orders',
    'Customers',
    'Delivery Tracking',
    'Restaurants',
    'Analytics',
    'Settings'
  ];

  const handleLogout = () => {
    // Add logout logic here
    console.log('Logging out...');
    alert('Logout functionality would be implemented here');
  };

  const getMenuItemStyle = (item) => {
    const isActive = activeItem === item;
    const isHovered = hoveredItem === item;

    // Background colors for different states
    let backgroundColor = 'transparent';
    if (isActive) {
      backgroundColor = '#eff6ff'; // Light blue for active
    } else if (isHovered) {
      backgroundColor = '#f8fafc'; // Light gray for hover
    }

    return {
      display: 'block',
      padding: '12px 24px',
      color: isActive ? '#3b82f6' : '#64748b',
      textDecoration: 'none',
      fontWeight: isActive ? '600' : '400',
      backgroundColor: backgroundColor,
      borderRight: isActive ? '3px solid #3b82f6' : 'none',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer',
      transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
      borderRadius: isHovered ? '0 8px 8px 0' : '0',
      border: isHovered ? '1px solid #e2e8f0' : '1px solid transparent',
      boxShadow: isHovered ? '0 2px 8px rgba(0, 0, 0, 0.05)' : 'none'
    };
  };

  // Icon for each menu item
  const getMenuItemIcon = (item) => {
    const icons = {
      'Dashboard': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
      ),
      'Orders': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
      ),
      'Customers': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      'Delivery Tracking': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 17h4V5H2v12h3m18 0h-3M2 17l3 3m16 0l3-3"></path>
          <circle cx="7" cy="17" r="2"></circle>
          <circle cx="17" cy="17" r="2"></circle>
        </svg>
      ),
      'Restaurants': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
          <line x1="6" y1="1" x2="6" y2="4"></line>
          <line x1="10" y1="1" x2="10" y2="4"></line>
          <line x1="14" y1="1" x2="14" y2="4"></line>
        </svg>
      ),
      'Analytics': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10"></line>
          <line x1="12" y1="20" x2="12" y2="4"></line>
          <line x1="6" y1="20" x2="6" y2="14"></line>
        </svg>
      ),
      'Settings': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      )
    };
    return icons[item] || null;
  };

  return (
    <div className="sidebar" style={{ 
      display: 'flex', 
      flexDirection: 'column',
      height: '100vh',
      background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)'
    }}>
      {/* Header */}
      <div>
        <div className="sidebar-header" style={{ 
          padding: '0 24px 24px', 
          borderBottom: '1px solid #e2e8f0',
          background: 'white'
        }}>
          <h1 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: '#1e293b',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Foodbond</h1>
        </div>
        
        {/* Navigation */}
        <nav style={{ marginTop: '24px', padding: '0 8px' }}>
          <ul style={{ listStyle: 'none' }}>
            {menuItems.map((item) => (
              <li key={item} style={{ marginBottom: '4px' }}>
                <div
                  style={getMenuItemStyle(item)}
                  onClick={() => setActiveItem(item)}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* Gradient overlay for hover effect */}
                  {hoveredItem === item && !activeItem && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(99, 102, 241, 0.04) 100%)',
                      zIndex: 1,
                      borderRadius: '0 8px 8px 0'
                    }}></div>
                  )}
                  
                  {/* Active item indicator with gradient */}
                  {activeItem === item && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      bottom: 0,
                      width: '3px',
                      background: 'linear-gradient(180deg, #3b82f6 0%, #1e40af 100%)',
                      zIndex: 2,
                      borderRadius: '0 2px 2px 0'
                    }}></div>
                  )}
                  
                  {/* Menu content */}
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px',
                    position: 'relative',
                    zIndex: 3
                  }}>
                    <div style={{ 
                      opacity: activeItem === item ? 1 : hoveredItem === item ? 0.9 : 0.7,
                      transition: 'all 0.3s ease',
                      transform: hoveredItem === item ? 'scale(1.1)' : 'scale(1)'
                    }}>
                      {getMenuItemIcon(item)}
                    </div>
                    <span style={{ 
                      fontSize: '14px',
                      fontWeight: activeItem === item ? '600' : '500',
                      transition: 'all 0.3s ease',
                      background: activeItem === item ? 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)' : 'none',
                      WebkitBackgroundClip: activeItem === item ? 'text' : 'none',
                      WebkitTextFillColor: activeItem === item ? 'transparent' : 'inherit',
                      backgroundClip: activeItem === item ? 'text' : 'none'
                    }}>
                      {item}
                    </span>
                  </div>

                  {/* Subtle shine effect on hover */}
                  {hoveredItem === item && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent)',
                      animation: 'shine 1s ease-in-out',
                      zIndex: 1,
                      borderRadius: '0 8px 8px 0'
                    }}></div>
                  )}

                  {/* Hover border effect */}
                  {hoveredItem === item && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      border: '1px solid rgba(59, 130, 246, 0.2)',
                      borderRadius: '0 8px 8px 0',
                      zIndex: 1,
                      pointerEvents: 'none'
                    }}></div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Logout Button - Pushed to bottom */}
      <div style={{ 
        marginTop: 'auto', 
        padding: '24px',
        borderTop: '1px solid #e2e8f0',
        background: 'white'
      }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            backgroundColor: 'transparent',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            color: '#64748b',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#fef2f2';
            e.target.style.borderColor = '#ef4444';
            e.target.style.color = '#ef4444';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.borderColor = '#e2e8f0';
            e.target.style.color = '#64748b';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          {/* Logout icon */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16,17 21,12 16,7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
          
          {/* Hover effect for logout button */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, transparent 100%)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            borderRadius: '8px'
          }}></div>
        </button>
      </div>

      <style jsx>{`
        @keyframes shine {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }
      `}</style>
    </div>
  );
}