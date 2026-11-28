// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://mapache-soft.com',
	base: '/',
	integrations: [sitemap()],
});
