import React from 'react';

const ChatInput = ({ input, setInput, handleSend }) => {
  return (
    <form onSubmit={handleSend} className="input-area">
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="e.g., How do I play the intro to Nothing Else Matters?"
      />
      <button type="submit">Send</button>
    </form>
  );
};

export default ChatInput;