import { SITE_URL } from '@/data/portfolioData';

export default function robots() {
  return {
    rules: [
      {
        userAgent: ['*', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'],
        allow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
