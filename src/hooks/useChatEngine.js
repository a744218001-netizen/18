import { useState, useCallback, useEffect } from 'react';

// Get current formatted time HH:MM
const getFormattedTime = () => {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  const ampm = hours >= 12 ? '下午' : '上午';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0' + minutes : minutes;
  return `${ampm} ${hours}:${minutes}`;
};

export const useChatEngine = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeCategory, setActiveCategory] = useState('concierge');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [infoPanelOpen, setInfoPanelOpen] = useState(false);

  // Initialize with greeting
  useEffect(() => {
    setMessages([
      {
        id: 'init-msg',
        sender: 'concierge',
        text: '尊敬的魏先生，歡迎回到 **Aura 曜境尊榮管家服務**。\n\n我是您的首席專屬管家。今日已為您對接所有私人直達權益，請問有什麼我可以協助您的嗎？您可以隨時向我提出頂級高爾夫球場預定、私人飛機調度、米其林三星饗宴預約或精緻腕錶收藏等生活細節安排。',
        time: getFormattedTime(),
        cardData: null,
      }
    ]);
  }, []);

  // Simulator core reply logic
  const handleReply = useCallback((userText) => {
    setIsTyping(true);

    // Simulate luxury concierge response delay
    setTimeout(() => {
      let replyText = '';
      let cardData = null;
      const cleanText = userText.toLowerCase();

      if (cleanText.includes('米其林') || cleanText.includes('餐廳') || cleanText.includes('美食') || cleanText.includes('晚餐')) {
        replyText = '為您推薦本季曜境會員尊享的米其林三星美饌 —— **『曜境 • 極致白松露松阪牛饗宴』**。我們已為您鎖定該餐廳名額極其稀缺的 VIP 專屬包廂，由主廚為您親自定制私人菜單與餐酒搭配。';
        cardData = {
          id: 'michelin_dinner',
          title: '曜境 • 米其林三星白松露極致饗宴',
          desc: '由米其林三星主廚聯手打造，引進義大利阿爾巴白松露與頂級神戶 A5 和牛，尊享私人百年酒窖特選藏酒搭配。',
          price: 'NT$ 18,800 / 人 起',
          badge: '米其林三星 • 私人包廂',
          imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop'
        };
      } else if (cleanText.includes('飛機') || cleanText.includes('直升機') || cleanText.includes('直昇機') || cleanText.includes('航空')) {
        replyText = '好的，已為您聯絡 **Aura 私人航空調度中心**。我們已為您規劃好明日最合適的直升機接送方案，航程僅需 35 分鐘，可直接降落於您的私人別墅或莊園起降點。';
        cardData = {
          id: 'private_helicopter',
          title: '曜境空中快線 • 私人直升機尊榮接送',
          desc: '搭載空客雙引擎奢華定製直升機，配備專業雙機長執飛，提供全程起降點無縫接駁與極致隱私保護。',
          price: 'NT$ 120,000 / 單程',
          badge: '私人航空 • 24H快速調度',
          imageUrl: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=600&auto=format&fit=crop'
        };
      } else if (cleanText.includes('別墅') || cleanText.includes('酒店') || cleanText.includes('住宿') || cleanText.includes('度假') || cleanText.includes('渡假')) {
        replyText = '為您甄選了享譽國際的頂級避世度假別墅 —— **『安縵極境 • 懸崖海景泳池別墅』**。此別墅配備私人無邊際泳池，並由 Aura 管家團隊聯手安縵提供 24 小時無微不至的貼身尊榮服務。';
        cardData = {
          id: 'luxury_hotel',
          title: '安縵極境 • 懸崖海景泳池別墅',
          desc: '坐落於懸崖之巔，坐擁 270 度壯麗印度洋海景，尊享 50 米私人懸浮泳池與專屬直達海灘通道。',
          price: 'NT$ 85,000 / 晚 起',
          badge: '奢華避世 • 尊榮別墅',
          imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=600&auto=format&fit=crop'
        };
      } else if (cleanText.includes('名車') || cleanText.includes('跑車') || cleanText.includes('租車') || cleanText.includes('座駕') || cleanText.includes('出行')) {
        replyText = '已為您對接 Aura 專屬頂級豪华座駕車隊。推薦您使用本季最熱門的豪華座駕專車服務，讓您的出行體驗盡顯尊貴典雅與安全無虞。';
        cardData = {
          id: 'luxury_car',
          title: '勞斯萊斯 Cullinan 尊榮專車接送',
          desc: '配備專業雙語特勤司機，車內備有頂級唐培里儂香檳、個人化座艙溫度及降噪隱私隔屏。',
          price: 'NT$ 38,000 / 天 起',
          badge: '奢華座駕 • 專屬司機',
          imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop'
        };
      } else if (cleanText.includes('遊艇') || cleanText.includes('出海') || cleanText.includes('航海')) {
        replyText = '已為您聯絡皇家私人遊艇俱樂部。本週末 **『曜境一號 (Aura One)』豪華超級遊艇** 已為您整備就緒，隨船配備私人星級主廚、專業水手及各類高端水上娛樂設備。';
        cardData = {
          id: 'luxury_yacht',
          title: '曜境一號 • 豪華超級遊艇私人海島行',
          desc: '82 呎三層豪華超級遊艇，配備露天按摩浴缸、多功能奢華沙龍區、星級名廚隨船定制頂級海鮮饗宴。',
          price: 'NT$ 250,000 / 6小時',
          badge: '超級遊艇 • 皇家俱樂部',
          imageUrl: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=600&auto=format&fit=crop'
        };
      } else if (cleanText.includes('你好') || cleanText.includes('您好') || cleanText.includes('哈囉') || cleanText.includes('hello')) {
        replyText = '尊敬的魏先生您好，我是您的首席管家。隨時為您待命，請問今日有什麼生活細節、商務差旅或奢華體驗需要我為您提前打理？';
      } else if (cleanText.startsWith('我想預訂：') || cleanText.includes('我想預約：')) {
        const title = userText.replace(/我想預訂：|我想預約：/g, '').trim();
        replyText = `收到！已為您向調度總部提交 **『${title}』** 的預約申請。Aura 尊榮管家總部正為您開闢私人特別通道進行審核，專屬經理將於 3 分鐘內透過您的私人加密電話與您聯絡，確認行程細節並為您奉上專屬合約。請您放心，曜境隨時為您提供至臻服務。`;
      } else {
        replyText = `尊敬的魏先生，我已將您的需求 **「${userText}」** 呈報至 **Aura 尊榮調度總部**。我們將為您協調全球奢華資源，客製化打造專屬方案，並在 5 分鐘內為您在聊天室呈上精準規劃與優惠報價。請您稍候，管家始終陪伴您身旁。`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `concierge-reply-${Date.now()}`,
          sender: 'concierge',
          text: replyText,
          time: getFormattedTime(),
          cardData,
        },
      ]);
      setIsTyping(false);
    }, 1500); // 1.5 seconds realistic delay
  }, []);

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        id: `user-msg-${Date.now()}`,
        sender: 'user',
        text,
        time: getFormattedTime(),
        cardData: null,
      },
    ]);

    // Handle bot reply
    handleReply(text);
  }, [handleReply]);

  const clickBookingCard = useCallback((title) => {
    sendMessage(`我想預約：${title}`);
  }, [sendMessage]);

  return {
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
  };
};
