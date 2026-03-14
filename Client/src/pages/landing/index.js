import { useState, useEffect, useRef } from 'react';
import './index.css'
import Chatbot from '../../components/Chatbot.js';
import Sidebar from '../../components/Sidebar.js';

const Landing = () => {
  const [ sidebarWidth, setSidebarWidth ] = useState(260); 
  const [ theme , setTheme ] = useState('dark');

  const [ history, setHistory ] = useState([])

  const [ activeChatId, setActiveChatId ] = useState(null);

  const isDragging = useRef(false);
  const handleMouseDown = (e) => {
      e.preventDefault();
      isDragging.current = true;
      document.body.style.cursor = 'col-resize'; 
  };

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
   
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div className="landing-page" data-theme={theme}>
      
      <Sidebar
        sidebarWidth={sidebarWidth}
        setTheme={setTheme}
        theme={theme}
        activeChatId={activeChatId}
        setActiveChatId={setActiveChatId}
        history={history}
        setHistory={setHistory}
      />
      <div className="resizer" onMouseDown={handleMouseDown}></div>
      <Chatbot activeChatId={activeChatId} setActiveChatId={setActiveChatId} history={history} setHistory={setHistory} />
    </div>
  )
};

export default Landing;