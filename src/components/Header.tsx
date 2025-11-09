
import React from 'react';

const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08.5.5 0 0 1 .9-.32 1.5 1.5 0 0 0 2.94.94 1.5 1.5 0 0 0 .1-2.43.5.5 0 0 1 .1-.65 2.5 2.5 0 0 1 2.92-3.18.5.5 0 0 1 .37.66 1.5 1.5 0 0 0-.1 2.52.5.5 0 0 1-.5.82 2.5 2.5 0 0 1-4.13-2.14.5.5 0 0 1 .92-.26 1.5 1.5 0 0 0 2.37 1.29a.5.5 0 0 1 .5.82c-.63.8-1.5 1.2-2.5 1.22a2.5 2.5 0 0 1-2.5-2.5c0-1.42 1.21-2.58 2.68-2.5a2.5 2.5 0 0 1 2.32 2.5"/>
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08.5.5 0 0 0-.9-.32 1.5 1.5 0 0 1-2.94.94 1.5 1.5 0 0 1-.1-2.43.5.5 0 0 0-.1-.65 2.5 2.5 0 0 0-2.92-3.18.5.5 0 0 0-.37.66 1.5 1.5 0 0 1 .1 2.52.5.5 0 0 0 .5.82 2.5 2.5 0 0 0 4.13-2.14.5.5 0 0 0-.92-.26 1.5 1.5 0 0 1-2.37 1.29a.5.5 0 0 0-.5.82c.63.8 1.5 1.2 2.5 1.22A2.5 2.5 0 0 0 22 13.5c0-1.42-1.21-2.58-2.68-2.5a2.5 2.5 0 0 0-2.32 2.5"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-md p-4 flex items-center shrink-0">
        <BrainIcon />
        <h1 className="text-xl font-bold ml-2">LifeAI Assistant</h1>
    </header>
  );
};

export default Header;
