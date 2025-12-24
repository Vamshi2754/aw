/**
 * Discord Configuration
 * Update these values when invite links expire
 */

export const discordConfig = {
  // Current working invite (update when it expires)
  currentInvite: 'https://discord.gg/NN4R3jd63c',
  
  // Backup invites (create multiple and add here)
  backupInvites: [
    'https://discord.gg/NN4R3jd63c',
    'https://discord.gg/fhx8bNAruY', // Old backup
    // Create more invites and add here:
    // 'https://discord.com/invite/BACKUP1',
    // 'https://discord.com/invite/BACKUP2',
  ],
  
  // Server ID (permanent fallback, but requires login)
  serverId: '1379706352481599521',
  serverUrl: 'https://discord.com/channels/1379706352481599521',
  
  // Instructions for users
  joinInstructions: {
    title: 'Join ArthaChain Discord',
    message: 'Click to join our Discord community. If the link doesn\'t work, you may need to log in to Discord first.',
  }
};

/**
 * Get current Discord invite URL
 */
export const getDiscordUrl = (): string => {
  return discordConfig.currentInvite;
};

/**
 * Open Discord with smart fallback
 */
export const openDiscordLink = (): void => {
  if (typeof window !== 'undefined') {
    // Try primary invite first
    const newWindow = window.open(discordConfig.currentInvite, '_blank', 'noopener,noreferrer');
    
    // If popup blocked or fails, show user options
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      const userChoice = confirm(
        `${discordConfig.joinInstructions.message}\n\nClick OK to try again, or Cancel to use the direct server link (requires Discord login).`
      );
      
      if (userChoice) {
        // Try again with cache busting
        window.open(`${discordConfig.currentInvite}?t=${Date.now()}`, '_blank', 'noopener,noreferrer');
      } else {
        // Use server link as fallback
        window.open(discordConfig.serverUrl, '_blank', 'noopener,noreferrer');
      }
    }
  }
};