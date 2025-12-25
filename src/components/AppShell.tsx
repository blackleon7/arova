import React from 'react';

const AppShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col h-screen">
      <header className="fixed top-0 left-0 right-0 h-16 bg-gray-800 text-white flex items-center justify-center">
        <h1>Arova</h1>
      </header>
      <main className="flex-1 pt-16 pb-16 overflow-y-auto">
        {children}
      </main>
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-gray-800 text-white flex items-center justify-around">
        <a href="/">Home</a>
        <a href="/history">History</a>
        <a href="/profile">Profile</a>
      </nav>
    </div>
  );
};

export default AppShell;
