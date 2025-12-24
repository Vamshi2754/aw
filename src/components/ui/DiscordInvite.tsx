import React, { useState, useEffect } from 'react';
import { MessageCircle, ExternalLink, AlertCircle } from 'lucide-react';

interface DiscordInviteProps {
  className?: string;
  showText?: boolean;
}

export const DiscordInvite: React.FC<DiscordInviteProps> = ({ 
  className = "", 
  showText = true 
}) => {
  const [currentInviteIndex, setCurrentInviteIndex] = useState(0);
  const [showFallback, setShowFallback] = useState(false);
  
  // Multiple invite codes - rotate through them if one expires
  const inviteCodes = [
    'NN4R3jd63c',  // Primary invite
    'fhx8bNAruY',  // Backup invite
    // Add more invite codes here as backups
  ];
  
  const serverUrl = 'https://discord.com/channels/1379706352481599521';
  
  const handleDiscordClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    const currentInvite = `https://discord.gg/${inviteCodes[currentInviteIndex]}`;
    
    try {
      // Try current invite
      const newWindow = window.open(currentInvite, '_blank', 'noopener,noreferrer');
      
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        // If popup blocked, show fallback options
        setShowFallback(true);
      }
      
      // Set up a check to see if invite failed
      setTimeout(() => {
        if (newWindow && !newWindow.closed) {
          try {
            // If we can access the window and it shows invalid invite
            if (newWindow.location.href.includes('invite') && 
                newWindow.document.title.includes('Invalid')) {
              newWindow.close();
              handleFallback();
            }
          } catch (e) {
            // Cross-origin error is expected
          }
        }
      }, 2000);
      
    } catch (error) {
      console.error('Discord invite failed:', error);
      handleFallback();
    }
  };
  
  const handleFallback = () => {
    // Try next invite code or use server link
    if (currentInviteIndex < inviteCodes.length - 1) {
      setCurrentInviteIndex(prev => prev + 1);
      // Retry with next invite
      const nextInvite = `https://discord.gg/${inviteCodes[currentInviteIndex + 1]}`;
      window.open(nextInvite, '_blank', 'noopener,noreferrer');
    } else {
      // All invites failed, use server link
      window.open(serverUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="relative group">
      <a
        href={`https://discord.gg/${inviteCodes[currentInviteIndex]}`}
        onClick={handleDiscordClick}
        className={`flex items-center gap-2 ${className}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle className="w-4 h-4" />
        {showText && <span>Discord</span>}
      </a>
      
      {/* Fallback options */}
      {showFallback && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-20 min-w-[200px]">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <AlertCircle className="w-4 h-4" />
            <span>Invite link issue?</span>
          </div>
          <div className="space-y-2">
            <button
              onClick={() => {
                window.open(`https://discord.gg/${inviteCodes[0]}`, '_blank');
                setShowFallback(false);
              }}
              className="block w-full text-left text-sm text-blue-600 hover:text-blue-800"
            >
              Try invite again
            </button>
            <button
              onClick={() => {
                window.open(serverUrl, '_blank');
                setShowFallback(false);
              }}
              className="block w-full text-left text-sm text-blue-600 hover:text-blue-800"
            >
              Use direct server link
            </button>
          </div>
          <button
            onClick={() => setShowFallback(false)}
            className="absolute top-1 right-1 text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>
      )}
      
      {/* Tooltip */}
      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
        Join our Discord community
        <div className="absolute top-full left-2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-black"></div>
      </div>
    </div>
  );
};