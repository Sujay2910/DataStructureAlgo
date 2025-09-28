import React, { useState } from 'react';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, user: true }]);
    setInput('');
    // Add chatbot response logic here
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-lg rounded-lg p-4 flex flex-col">
      <div className="flex-grow overflow-auto mb-2 h-96">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-2 p-2 rounded ${msg.user ? 'bg-blue-400 text-white self-end' : 'bg-gray-200 self-start'}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          type="text"
          className="flex-grow border rounded-l px-3 py-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600">
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
