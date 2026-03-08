import React from 'react';
import ReactMarkdown from 'react-markdown';

const Message = ({ message }) => {
  return (
    <div className={`message-wrapper ${message.role}`}>
      <div className={`message ${message.role}`}>
        {message.role === 'bot' ? (
          <ReactMarkdown>{message.text}</ReactMarkdown>
        ) : (
          message.text
        )}
      </div>
    </div>
  );
};

export default Message;