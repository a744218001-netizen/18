import React from 'react';
import { 
  User, 
  Zap, 
  Compass, 
  Calendar, 
  PhoneCall, 
  Briefcase, 
  TrendingUp 
} from 'lucide-react';

const InfoPanel = ({ isOpen, onClose }) => {
  const quickActions = [
    { label: '一鍵緊急通話', icon: PhoneCall },
    { label: '委託私人秘書', icon: Briefcase },
    { label: '尊榮帳務對帳', icon: TrendingUp },
  ];

  const promotionalEvents = [
    {
      id: 'event1',
      tag: '奢華特邀',
      title: '摩納哥遊艇展 VIP 入場券',
      desc: '全球頂級超級遊艇展會，為您保留第一排登船參觀與貴賓晚宴資格。',
    },
    {
      id: 'event2',
      tag: '極致體驗',
      title: '瑞士雪山避世古堡七日行程',
      desc: '私人包機直達，入住阿爾卑斯奢華城堡，配備私人滑雪教練與米其林餐飲。',
    },
    {
      id: 'event3',
      tag: '名額限定',
      title: '京都嵐山「極庵」私人溫泉會所',
      desc: '僅對受邀黑卡會員開放的百年溫泉，尊享秋季紅葉私人包場體驗。',
    }
  ];

  const handleShortcutClick = (action) => {
    alert(`【Aura 尊榮快線】已為您送出「${action}」指令，專屬祕書團隊將立即聯絡您。`);
  };

  return (
    <aside className={`infopanel-container ${isOpen ? 'open' : ''}`}>
      {/* VIP Details Section */}
      <div className="infopanel-section">
        <h3 className="infopanel-section-title">
          <User size={18} />
          <span>尊榮會員檔案</span>
        </h3>
        <div className="vip-details-box">
          <div className="vip-detail-row">
            <span className="vip-detail-label">貴賓姓名</span>
            <span className="vip-detail-value">魏先生 / Mr. Wei</span>
          </div>
          <div className="vip-detail-row">
            <span className="vip-detail-label">會員階級</span>
            <span className="vip-detail-value gold-text">Centurion 黑卡</span>
          </div>
          <div className="vip-detail-row">
            <span className="vip-detail-label">專屬顧問</span>
            <span className="vip-detail-value">首席管家 Aura AI</span>
          </div>
          <div className="vip-detail-row">
            <span className="vip-detail-label">特快通道碼</span>
            <span className="vip-detail-value" style={{fontFamily: 'monospace'}}>AC-88992</span>
          </div>
        </div>
      </div>

      {/* Shortcuts Actions */}
      <div className="infopanel-section">
        <h3 className="infopanel-section-title">
          <Zap size={18} />
          <span>管家特快服務</span>
        </h3>
        <div className="shortcut-buttons-grid">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <button 
                key={idx} 
                className="shortcut-btn"
                onClick={() => handleShortcutClick(action.label)}
              >
                <Icon className="shortcut-btn-icon" size={16} />
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated Events Promo */}
      <div className="infopanel-section">
        <h3 className="infopanel-section-title">
          <Compass size={18} />
          <span>本季精選活動</span>
        </h3>
        <div className="promo-list">
          {promotionalEvents.map((evt) => (
            <div 
              key={evt.id} 
              className="promo-card"
              onClick={() => handleShortcutClick(`預約 ${evt.title}`)}
            >
              <span className="promo-tag">{evt.tag}</span>
              <h4 className="promo-title">{evt.title}</h4>
              <p className="promo-desc">{evt.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default InfoPanel;
