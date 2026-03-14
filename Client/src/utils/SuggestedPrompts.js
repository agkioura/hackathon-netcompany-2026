import React from 'react';
import { suggestedPrompts } from '../utils/constants';

const SuggestedPrompts = ({ onPromptClick }) => {
  return (
    <div className="starter-prompts">
      {suggestedPrompts.map((prompt, index) => (
        <button 
          key={index} 
          className="prompt-btn"
          onClick={() => onPromptClick(prompt)}
        >
          {prompt}
        </button>
      ))}
    </div>
  );
};

export default SuggestedPrompts;