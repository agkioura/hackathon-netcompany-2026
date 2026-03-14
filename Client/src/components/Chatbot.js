import { useState, useEffect, useRef } from 'react';
import Message from './Message';
import ChatInput from './ChatInput';
import { defaultMessage} from '../utils/constants';
import SuggestedPrompts from '../utils/SuggestedPrompts';

const Chatbot = ({ activeChatId, setActiveChatId, history, setHistory }) => {

  const [loadingResponse , setLoadingResponse] = useState(false);
  const activeChatIdRef = useRef(activeChatId);
  const [messages, setMessages] = useState([defaultMessage]);
  const [input, setInput] = useState(''); 
  
  const [loadingChatId, setLoadingChatId] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loadingChatId]);

  useEffect(() => {
    activeChatIdRef.current = activeChatId;
    if(activeChatId){
      setMessages(history.find(c => c.id === activeChatId).messages);
    }
    else{
      setMessages([defaultMessage]);
    }
  }, [activeChatId]);

  const processMessage = async (textToSend) => {
     if (!textToSend.trim()) return;

    const userMsg = { role: 'user', text: textToSend };
    let targetChatId = activeChatIdRef.current;

    if (!targetChatId) {
      targetChatId = Date.now();
      setActiveChatId(targetChatId);
      setHistory((prev) => [
        { id: targetChatId, title: textToSend, messages: [defaultMessage, userMsg] }, 
        ...prev
      ]);
    } else {
      setHistory((prev) => prev.map(chat =>
        chat.id === targetChatId ? { ...chat, messages: [...chat.messages, userMsg] } : chat
      ));
    }

    if (activeChatIdRef.current === targetChatId) {
      setMessages((prev) => [...prev, userMsg]);
    }

    setLoadingChatId(targetChatId);

    try {
      setLoadingResponse(true);
      const response = await fetch(`http://localhost:5000/api/llm/${textToSend}`);
      const data = await response.json();

        setHistory((prevHistory) => prevHistory.map(chat =>
          chat.id === targetChatId ? { ...chat, messages: [...chat.messages, data] } : chat
        ));
        
        if (activeChatIdRef.current === targetChatId) {
          setMessages((prev) => [...prev, data]);
        }
      setLoadingChatId((prev) => (prev === targetChatId ? null : prev));
      setLoadingResponse(false);
    } catch (error) {
      console.error(error);
      setLoadingChatId((prev) => (prev === targetChatId ? null : prev));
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
      <div className="chat-container">
        <div className="message-list">
          {messages.map((msg, index) => (
            <Message key={index} message={msg} />
          ))}
          
          {loadingChatId !== null && loadingChatId === activeChatId && (
            <div className="message-wrapper assistant">
              <div className="message assistant typing">Thinking...</div>
            </div>
          )}

          {messages.length === 1 && !loadingResponse && (
            <SuggestedPrompts onPromptClick={handlePromptClick}/>
          )}

          <div ref={messagesEndRef} />
        </div>
        
        <ChatInput 
        input={input} 
        setInput={setInput} 
        handleSend={handleSend} 
        disabled={loadingResponse} 
        />
        
      </div>
  );
};

export default Chatbot;