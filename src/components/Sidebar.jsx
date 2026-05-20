import React from 'react';
import { 
  Crown, 
  Plane, 
  Car, 
  Utensils, 
  Palmtree, 
  Sparkles, 
  Settings, 
  ShieldCheck 
} from 'lucide-react';

const Sidebar = ({ activeCategory, setActiveCategory, isOpen, onClose }) => {
  const menuItems = [
    { id: 'concierge', label: '尊榮管家客服', icon: Crown },
    { id: 'jet', label: '私人飛機 / 直升機', icon: Plane },
    { id: 'car', label: '奢華名車預定', icon: Car },
    { id: 'dining', label: '精緻美饌預約', icon: Utensils },
    { id: 'hotel', label: '極致避世別墅', icon: Palmtree },
    { id: 'jewelry', label: '頂級珠寶腕錶', icon: Sparkles },
  ];

  return (
    <>
      {/* Mobile Drawer Overlay */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`} 
        onClick={onClose}
      />
      
      <aside className={`sidebar-container ${isOpen ? 'open' : ''}`}>
        {/* Brand Section */}
        <div className="sidebar-brand">
          <Crown className="brand-icon" size={24} />
          <h1 className="brand-logo">AURA</h1>
        </div>

        {/* VIP Black Member Card */}
        <div className="sidebar-vip-card">
          <div className="vip-card-glow">
            <div className="vip-card-header">
              <span className="vip-card-title">Centurion Member</span>
              <div className="vip-card-chip" />
            </div>
            <div className="vip-card-info">
              <div className="vip-card-name">魏先生 / Mr. Wei</div>
              <div className="vip-card-number">
                <span>•••• •••• •••• 8888</span>
                <span className="vip-card-badge">VIP BLACK</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Categories */}
        <nav className="sidebar-nav">
          <span className="nav-section-title">極致尊榮服務</span>
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className={`nav-item ${activeCategory === item.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(item.id);
                  onClose(); // Close mobile drawer on selection
                }}
              >
                <IconComponent className="nav-item-icon" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="vip-status">
            <div className="status-indicator" />
            <span className="status-text">專屬加密通道已連線</span>
          </div>
          <button className="settings-btn" title="管家設定">
            <Settings size={18} />
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
