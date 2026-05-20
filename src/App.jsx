import React from 'react';
import { Menu, Info, Globe, Shield, Crown } from 'lucide-react';
import Sidebar from './components/Sidebar';
import InfoPanel from './components/InfoPanel';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import { useChatEngine } from './hooks/useChatEngine';
import './styles/App.css';
import './styles/Sidebar.css';
import './styles/Chat.css';
import './styles/InfoPanel.css';

function App() {
  const {
    messages,
    isTyping,
    sendMessage,
    clickBookingCard,
    activeCategory,
    setActiveCategory,
    sidebarOpen,
    setSidebarOpen,
    infoPanelOpen,
    setInfoPanelOpen,
  } = useChatEngine();

  const handleOpenBenefits = () => {
    alert('【Aura 曜境特選】已使用高級加密協定為您同步「Centurion 尊榮會員權益」。\n\n您目前享有：\n1. 私人停機位優先調度權\n2. 全球米其林餐廳主廚特約包廂\n3. 私人管家 24H 行動支援');
  };

  return (
    <div className="app-container">
      {/* Background elegant glows */}
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      {/* Left Sidebar Menu */}
      <Sidebar 
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory} 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Central Chat Dashboard Area */}
      <main className="main-dashboard">
        <header className="dashboard-header">
          <div className="header-left">
            <button 
              className="menu-toggle-btn" 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              title="切換選單"
            >
              <Menu size={22} />
            </button>
            <div className="agent-profile">
              <div className="agent-avatar-container">
                <div className="agent-avatar">A</div>
                <div className="agent-status-dot" />
              </div>
              <div className="agent-info">
                <h2>首席尊榮管家 Aura</h2>
                <p>
                  <Crown size={12} />
                  <span>五星奢華服務團隊連線中</span>
                </p>
              </div>
            </div>
          </div>

          <div className="header-right">
            <button 
              className="header-btn" 
              onClick={handleOpenBenefits}
              title="查看尊榮權益"
            >
              <Shield size={14} />
              <span className="desktop-only">尊榮權益</span>
            </button>
            
            <button 
              className="header-btn"
              onClick={() => setInfoPanelOpen(!infoPanelOpen)}
              title="查看詳情資訊"
            >
              <Info size={16} />
              <span className="desktop-only">會員資訊</span>
            </button>
          </div>
        </header>

        {/* Dynamic Scrollable Chat Box */}
        <ChatWindow 
          messages={messages} 
          isTyping={isTyping} 
          onBookingClick={clickBookingCard}
        />

        {/* Chat Message Input Bar */}
        <ChatInput onSend={sendMessage} />
      </main>

      {/* Right Info Drawer Panel */}
      <InfoPanel 
        isOpen={infoPanelOpen} 
        onClose={() => setInfoPanelOpen(false)} 
      />
    </div>
  );
}

export default App;
