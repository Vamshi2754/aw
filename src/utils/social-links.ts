import { openDiscordLink, getDiscordUrl } from '@/config/discord';

/**
 * Utility functions for handling social media links
 */

export const handleDiscordLink = () => {
  openDiscordLink();
};

export const socialMediaLinks = {
  telegram: 'https://t.me/arthachain',
  github: 'https://github.com/Arthachain',
  linkedin: 'https://www.linkedin.com/company/arthachain',
  discord: getDiscordUrl(), // Permanent server link - never expires
  x: 'https://x.com/arthachain',
};