import ReactMarkdown from 'react-markdown';

const Message = ({ message }) => {
  return (
    <div className={`message-wrapper ${message.role}`}>
      <div className={`message ${message.role}`}>
        {message.role === 'assistant' ? (
          <ReactMarkdown>{message.content}</ReactMarkdown>
        ) : (
          message.text
        )}
      </div>
    </div>
  );
};

export default Message;