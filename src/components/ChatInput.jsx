import React, { useState, useRef, useEffect } from 'react';
import { SendHorizontal, Paperclip, Mic, Image } from 'lucide-react';

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const suggestions = [
    { text: '預訂明日米其林三星餐廳', label: '🍽️ 米其林三星' },
    { text: '推薦東京奢華避世酒店', label: '🏨 奢華避世酒店' },
    { text: '安排私人直升機接送', label: '🚁 私人直升機' },
    { text: '租借勞斯萊斯敞篷車', label: '🏎️ 勞斯萊斯跑車' },
    { text: '預約豪華超級遊艇出海', label: '⛵ 超級遊艇派對' },
  ];

  // Auto resize textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '24px';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight - 12, 120)}px`;
    }
  }, [text]);

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = '24px';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleMockAction = (type) => {
    alert(`【Aura 尊榮通道】已為您對接安全伺服器，模擬「${type}」上傳中。`);
  };

  return (
    <div className="chat-input-outer-wrapper">
      {/* Suggestions Carousel */}
      <div className="suggestions-container">
        {suggestions.map((sug, idx) => (
          <button
            key={idx}
            className="suggestion-chip"
            onClick={() => onSend(sug.text)}
          >
            <span>{sug.label}</span>
          </button>
        ))}
      </div>

      {/* Main Glass Panel Input */}
      <div className="chat-input-glass-panel">
        <div className="chat-input-text-row">
          <textarea
            ref={textareaRef}
            className="chat-textarea"
            placeholder="與首席專屬管家交談，開啟您的尊榮體驗..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
        </div>

        <div className="chat-input-actions-row">
          <div className="input-utility-buttons">
            <button 
              className="utility-btn" 
              title="夾帶文件/合約"
              onClick={() => handleMockAction('夾帶合約')}
            >
              <Paperclip size={18} />
            </button>
            <button 
              className="utility-btn" 
              title="上傳圖片/照片"
              onClick={() => handleMockAction('上傳圖片')}
            >
              <Image size={18} />
            </button>
            <button 
              className="utility-btn" 
              title="語音指令"
              onClick={() => handleMockAction('語音指令')}
            >
              <Mic size={18} />
            </button>
          </div>

          <button
            className="send-btn"
            onClick={handleSend}
            disabled={!text.trim()}
            title="傳送訊息"
          >
            <SendHorizontal size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
