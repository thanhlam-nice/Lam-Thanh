import React from 'react';

const FloatingButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce">
      <button className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition">
        <span className="font-bold text-xs">Zalo</span>
      </button>
    </div>
  );
};

export default FloatingButton;