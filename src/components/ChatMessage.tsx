
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
);

const AssistantIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08.5.5 0 0 1 .9-.32 1.5 1.5 0 0 0 2.94.94 1.5 1.5 0 0 0 .1-2.43.5.5 0 0 1 .1-.65 2.5 2.5 0 0 1 2.92-3.18.5.5 0 0 1 .37.66 1.5 1.5 0 0 0-.1 2.52.5.5 0 0 1-.5.82 2.5 2.5 0 0 1-4.13-2.14.5.5 0 0 1 .92-.26 1.5 1.5 0 0 0 2.37 1.29a.5.5 0 0 1 .5.82c-.63.8-1.5 1.2-2.5 1.22a2.5 2.5 0 0 1-2.5-2.5c0-1.42 1.21-2.58 2.68-2.5a2.5 2.5 0 0 1 2.32 2.5"/>
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08.5.5 0 0 0-.9-.32 1.5 1.5 0 0 1-2.94.94 1.5 1.5 0 0 1-.1-2.43.5.5 0 0 0-.1-.65 2.5 2.5 0 0 0-2.92-3.18.5.5 0 0 0-.37.66 1.5 1.5 0 0 1 .1 2.52.5.5 0 0 0 .5.82 2.5 2.5 0 0 0 4.13-2.14.5.5 0 0 0-.92-.26 1.5 1.5 0 0 1-2.37 1.29a.5.5 0 0 0-.5.82c.63.8 1.5 1.2 2.5 1.22A2.5 2.5 0 0 0 22 13.5c0-1.42-1.21-2.58-2.68-2.5a2.5 2.5 0 0 0-2.32 2.5"/>
    </svg>
);


const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  const containerClasses = isUser ? 'flex justify-end' : 'flex justify-start';
  const bubbleClasses = isUser
    ? 'bg-blue-600 text-white rounded-br-none'
    : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none';
  
  const icon = isUser ? <UserIcon/> : <AssistantIcon/>;
  const iconOrder = isUser ? 'order-2' : 'order-1';
  const textOrder = isUser ? 'order-1' : 'order-2';

  return (
    <div className={`${containerClasses} items-start max-w-3xl mx-auto space-x-3`}>
        <div className={`flex-shrink-0 ${iconOrder} mt-1 ${isUser ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>{icon}</div>
        <div className={`p-4 rounded-lg shadow-md ${bubbleClasses} ${textOrder} max-w-xl`}>
            <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">{message.content}</div>
        </div>
    </div>
  );
};

export default ChatMessage;
