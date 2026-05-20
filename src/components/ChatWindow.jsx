import React, { useEffect, useRef } from 'react';
import MessageCard from './MessageCard';

const ChatWindow = ({ messages, isTyping, onBookingClick }) => {
  const scrollRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  return (
    <div className="chat-history-area" ref={scrollRef}>
      {messages.map((msg) => (
        <MessageCard 
          key={msg.id} 
          message={msg} 
          onBookingClick={onBookingClick} 
        />
      ))}

      {/* Typing Indicator */}
      {isTyping && (
        <div className="message-row concierge">
          <div className="typing-indicator-bubble">
            <div className="typing-dot" />
            <div className="typing-dot" />
            <div className="typing-dot" />
            <span className="typing-status-text">專屬管家正在為您調度</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
