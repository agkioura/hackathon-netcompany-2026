import React from 'react';

const ChatInput = ({ input, setInput, handleSend, disabled }) => {
  return (
    <form onSubmit={handleSend} className="input-area">
      <input 
        type="text" 
        value={input} 
        disabled={disabled}
        onChange={(e) => setInput(e.target.value)} 
        placeholder="e.g., How do I play the intro to Nothing Else Matters?"
      />
      <button type="submit" disabled={disabled || !input.trim()}>Send</button>
    </form>
  );
};

export default ChatInput;