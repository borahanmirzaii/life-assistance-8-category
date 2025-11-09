
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Chat } from '@google/genai';
import { Message } from './types';
import { createChatSession } from './services/geminiService';
import Header from './components/Header';
import ChatMessages from './components/ChatMessages';
import ChatInput from './components/ChatInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your LifeAI assistant. How can I help you manage your life and well-being today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);

  useEffect(() => {
    chatSessionRef.current = createChatSession();
  }, []);

  const handleSendMessage = useCallback(async (newMessage: string) => {
    if (!newMessage.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: newMessage };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);

    try {
      if (!chatSessionRef.current) {
        throw new Error('Chat session not initialized.');
      }
      
      const stream = await chatSessionRef.current.sendMessageStream({ message: newMessage });

      let assistantResponse = '';
      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

      for await (const chunk of stream) {
        assistantResponse += chunk.text;
        setMessages((prevMessages) => {
          const newMessages = [...prevMessages];
          newMessages[newMessages.length - 1].content = assistantResponse;
          return newMessages;
        });
      }

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 font-sans">
      <Header />
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        <ChatMessages messages={messages} isLoading={isLoading} />
      </div>
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default App;
