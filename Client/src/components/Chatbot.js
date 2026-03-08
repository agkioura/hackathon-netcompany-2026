import React, { useState, useEffect, useRef } from 'react';
import Message from './Message';
import ChatInput from './ChatInput';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Ask me for tabs, tuning, or tips for any song!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const [sidebarWidth, setSidebarWidth] = useState(260); 
  const isDragging = useRef(false);

  const suggestedPrompts = [
    "How do I play the intro to Nothing Else Matters?",
    "What is the tuning for Everlong?",
    "Show me the C Major scale tabs",
    "Tips for playing bar chords?"
  ];

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      
      let newWidth = e.clientX;
      if (newWidth < 150) newWidth = 150; 
      if (newWidth > 500) newWidth = 500;
      
      setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        document.body.style.cursor = 'default'; 
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    const getSongs= async () => {
        const res = await fetch('http://localhost:5000/api/songList');
        if (!res.ok) {
            return ;
        }
        const data = await res.json();
        console.log(data);
    };
    getSongs()
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleMouseDown = (e) => {
    e.preventDefault();
    isDragging.current = true;
    document.body.style.cursor = 'col-resize'; 
  };

  const processMessage = async (textToSend) => {
    if (!textToSend.trim()) return;

    const userMsg = { role: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      setTimeout(() => {
        const botMsg = { 
            role: 'bot', 
            text: "Here are the chords for **Wonderwall**:\n\n* **Em7**\n* **G**\n* **Dsus4**\n* **A7sus4**\n\nAnd here is the tab:\n```text\ne|---3---3---|\nB|---3---3---|\nG|---0---2---|\n```" 
        };
        setMessages((prev) => [...prev, botMsg]);
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    processMessage(input);
    setInput(''); 
  };

  const handlePromptClick = (promptText) => {
    processMessage(promptText);
  };

  return (
    <div className="landing-page">
      
      <div className="sidebar" style={{ width: `${sidebarWidth}px` }}>
        
        <div style={{ padding: '10px 5px 20px 5px', borderBottom: '1px solid #444', marginBottom: '20px' }}>
          <h2 style={{ color: 'white', margin: 0, fontSize: '1.2rem' }}>🎸 AI Guitar Teacher</h2>
        </div>

        <button className="new-chat-btn" onClick={() => setMessages([messages[0]])}>
          + New Chat
        </button>
        
        <div className="history-list">
          <div className="history-item">Previous chat 1...</div>
          <div className="history-item">Previous chat 2...</div>
          <div className="history-item">Previous chat 3...</div>
        </div>
      </div>

      <div 
        className="resizer" 
        onMouseDown={handleMouseDown}
      ></div>

      <div className="chat-container">
        <div className="message-list">
          {messages.map((msg, index) => (
            <Message key={index} message={msg} />
          ))}
          
          {loading && (
            <div className="message-wrapper bot">
              <div className="message bot typing">Thinking...</div>
            </div>
          )}

          {messages.length === 1 && (
            <div className="starter-prompts">
              {suggestedPrompts.map((prompt, index) => (
                <button 
                  key={index} 
                  className="prompt-btn"
                  onClick={() => handlePromptClick(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
        
        <ChatInput input={input} setInput={setInput} handleSend={handleSend} />
      </div>

    </div>
  );
};

export default Chatbot;