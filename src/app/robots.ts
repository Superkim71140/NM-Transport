import type { MetadataRoute } from 'next';
import { SITE_URL } from '../data/site-config';

/**
 * robots.txt
 *
 * - Blocks only /api/ (the reviews endpoint has no indexable content).
 * - Explicitly ALLOWS the AI search crawlers that can send citation traffic
 *   (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended).
 *   Blocking them removes the brand from AI answers without any ranking upside.
 * - Declares the sitemap and the llms.txt / llms-full.txt reference files.
 *
 * NOTE: Google Search Console does not read llms.txt as a directive; it is
 * published for AI crawlers and for documentation purposes.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'anthropic-ai',
          'PerplexityBot',
          'Google-Extended',
          'Applebot-Extended',
          'CCBot',
        ],
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
