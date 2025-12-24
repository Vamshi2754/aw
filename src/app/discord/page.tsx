'use client';

import { useEffect } from 'react';

export default function DiscordRedirect() {
  useEffect(() => {
    // Redirect to current Discord invite
    window.location.href = 'https://discord.gg/NN4R3jd63c';
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Redirecting to Discord...</h1>
        <p className="text-gray-400 mb-6">
          If you're not redirected automatically, 
          <a 
            href="https://discord.gg/NN4R3jd63c" 
            className="text-[#8c52ff] hover:underline ml-1"
          >
            click here
          </a>
        </p>
        <div className="animate-spin w-8 h-8 border-2 border-[#8c52ff] border-t-transparent rounded-full mx-auto"></div>
      </div>
    </div>
  );
}