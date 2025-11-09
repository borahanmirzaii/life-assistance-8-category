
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
  const [error, setError] = useState<string | null>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  useEffect(() => {
    try {
      chatSessionRef.current = createChatSession();
    } catch (e: any) {
      setError(`Failed to initialize AI session: ${e.message}. Please check your API key.`);
      console.error(e);
    }
  }, []);

  const handleSendMessage = useCallback(async (newMessage: string) => {
    if (!newMessage.trim() || isLoading || !chatSessionRef.current) {
        if (!chatSessionRef.current) {
             setError('Chat session is not available. Please try refreshing the page.');
        }
        return;
    }

    const userMessage: Message = { role: 'user', content: newMessage };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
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
      setMessages((prevMessages) => {
          const newMessages = [...prevMessages];
          if(newMessages[newMessages.length -1].role === 'assistant' && newMessages[newMessages.length -1].content === ''){
              newMessages[newMessages.length-1] = errorMessage;
              return newMessages;
          }
          return [...newMessages, errorMessage]
      });
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 font-sans">
      <Header />
       {error && (
        <div className="p-4 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 text-center">
          {error}
        </div>
      )}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        <ChatMessages messages={messages} isLoading={isLoading} />
      </div>
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} disabled={!!error} />
      </div>
    </div>
  );
};

export default App;
