import React, { useState } from 'react';
import { Sparkles, CalendarRange } from 'lucide-react';

const MessageCard = ({ message, onBookingClick }) => {
  const { sender, text, time, cardData } = message;
  const [booked, setBooked] = useState(false);

  const handleBook = () => {
    if (booked) return;
    setBooked(true);
    onBookingClick(cardData.title);
  };

  // Helper to parse line breaks and standard bold syntax **text**
  const renderText = (content) => {
    return content.split('\n').map((line, lineIdx) => {
      // Parse bold markdown **text**
      const parts = line.split(/\*\*([^*]+)\*\*/g);
      return (
        <p key={lineIdx}>
          {parts.map((part, partIdx) => {
            // Even indexes are normal text, odd indexes are matched bold parts
            if (partIdx % 2 === 1) {
              return <strong key={partIdx} style={{ color: 'var(--accent-gold-bright)', fontWeight: '600' }}>{part}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className={`message-row ${sender}`}>
      <div className="message-bubble">
        <div className="message-content">
          {renderText(text)}
        </div>

        {/* Luxury Card Integration */}
        {cardData && (
          <div className="luxury-card">
            <div className="luxury-card-image-wrapper">
              {cardData.imageUrl ? (
                <img 
                  src={cardData.imageUrl} 
                  alt={cardData.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    e.target.style.display = 'none';
                  }}
                />
              ) : null}
              <div className="luxury-card-image-placeholder">
                <Sparkles size={32} strokeWidth={1} />
                <span style={{ fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                  AURA LUXURY SELECT
                </span>
              </div>
              <span className="luxury-card-badge">{cardData.badge}</span>
            </div>

            <div className="luxury-card-body">
              <h4 className="luxury-card-title">{cardData.title}</h4>
              <p className="luxury-card-desc">{cardData.desc}</p>
              
              <div className="luxury-card-footer">
                <div className="luxury-card-price-info">
                  <span className="luxury-card-price-label">尊榮會員價</span>
                  <span className="luxury-card-price">{cardData.price}</span>
                </div>
                <button 
                  className="luxury-card-btn"
                  onClick={handleBook}
                  disabled={booked}
                >
                  {booked ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CalendarRange size={12} />
                      預約處理中
                    </span>
                  ) : (
                    '立即預約'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        <span className="message-time">{time}</span>
      </div>
    </div>
  );
};

export default MessageCard;
