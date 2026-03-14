import { useState } from 'react';

const Sidebar = ({sidebarWidth , theme , setTheme , activeChatId , setActiveChatId , history , setHistory}) => {
  
  const [editingChatId, setEditingChatId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const handleNewChat = () => {
    setActiveChatId(null);
    setEditingChatId(null);
  };

  const handleSelectChat = (chatId) => {
    const selectedChat = history.find(c => c.id === chatId);
    if (selectedChat) {
      setActiveChatId(chatId);
      setEditingChatId(null); 
    }
  };
    
 const handleDeleteChat = (e, chatId) => {
    e.stopPropagation(); 
    setHistory((prev) => prev.filter(c => c.id !== chatId));
    
    if (activeChatId === chatId) {
      handleNewChat();
    }
  };

  const startEditing = (e, chat) => {
    e.stopPropagation();
    setEditingChatId(chat.id);
    setEditTitle(chat.title);
  };

  const saveEdit = (e, chatId) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      setHistory((prev) => 
        prev.map(c => c.id === chatId ? { ...c, title: editTitle } : c)
      );
    }
    setEditingChatId(null);
  };

    const toggleTheme = () => {
    theme === 'dark' ? setTheme('light') : setTheme('dark');
  };

return(<>
            <div className="sidebar" style={{ width: `${sidebarWidth}px` }}>
        
    <div style={{ padding: '10px 5px 20px 5px', borderBottom: '1px solid var(--border-sidebar)', marginBottom: '20px' }}>
        <h2 style={{ color: 'var(--text-sidebar)', margin: 0, fontSize: '1.2rem' }}>🎸 AI Guitar Teacher</h2>
    </div>

    <button className="new-chat-btn" onClick={handleNewChat}>
        + New Chat
    </button>

    <div className="history-list">
          {history.map((chat) => (
            <div 
              key={chat.id} 
              className="history-item"
              onClick={() => handleSelectChat(chat.id)}
              style={{ backgroundColor: chat.id === activeChatId ? 'var(--bg-sidebar-hover)' : 'transparent' }}
            >
              {editingChatId === chat.id ? (
                <div className="edit-mode" onClick={(e) => e.stopPropagation()}>
                  <input 
                    autoFocus
                    value={editTitle} 
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(e, chat.id)}
                  />
                  <button onClick={(e) => saveEdit(e, chat.id)}>💾</button>
                </div>
              ) : (
                <>
                  <span className="chat-title" title={chat.title}>🎸 {chat.title}</span>
                  <div className="chat-actions">
                    <button onClick={(e) => startEditing(e, chat)}>✏️</button>
                    <button onClick={(e) => handleDeleteChat(e, chat.id)}>🗑️</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

    <button 
        className="theme-toggle-btn" 
        onClick={toggleTheme}
        style={{ marginTop: 'auto' }} 
    >
        {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
    </button>
</div></>
      );
        
}

export default Sidebar;