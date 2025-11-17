'use client';

export default function StatsCard({ title, value, subtitle, type }) {
  // Define background styles for each card type
  const getCardStyle = (cardType) => {
    const baseStyle = {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '12px',
      padding: '20px',
      color: 'white',
      minHeight: '120px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    };

    const styles = {
      orders: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        icon: '📦'
      },
      revenue: {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        icon: '💰'
      },
      deliveries: {
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        icon: '🚚'
      },
      customers: {
        background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        icon: '👥'
      }
    };

    return { ...baseStyle, ...styles[cardType] };
  };

  const cardStyle = getCardStyle(type);

  return (
    <div style={cardStyle}>
      {/* Background Pattern */}
      <div style={{
        position: 'absolute',
        top: '0',
        right: '0',
        width: '80px',
        height: '80px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        transform: 'translate(30%, -30%)'
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '-20px',
        right: '-20px',
        width: '100px',
        height: '100px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '50%'
      }}></div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          marginBottom: '16px'
        }}>
          <div>
            <h3 style={{ 
              fontSize: '14px', 
              opacity: 0.9, 
              marginBottom: '8px',
              fontWeight: '500'
            }}>
              {title}
            </h3>
            <div style={{ 
              fontSize: '28px', 
              fontWeight: 'bold', 
              marginBottom: '4px',
              lineHeight: 1.2
            }}>
              {value}
            </div>
            {subtitle && (
              <div style={{ 
                fontSize: '12px', 
                opacity: 0.8 
              }}>
                {subtitle}
              </div>
            )}
          </div>
          
          {/* Icon */}
          <div style={{
            fontSize: '32px',
            opacity: 0.8,
            marginLeft: '16px'
          }}>
            {cardStyle.icon}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div style={{
        position: 'absolute',
        bottom: '8px',
        left: '8px',
        width: '40px',
        height: '40px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '8px',
        transform: 'rotate(45deg)'
      }}></div>
    </div>
  );
}