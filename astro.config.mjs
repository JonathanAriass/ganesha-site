// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://ganesha.jonyarias.com',
	integrations: [
		starlight({
			title: 'Ganesha',
			description:
				'A fast, modern, cross-platform database client for PostgreSQL, MySQL, MariaDB and MongoDB — with an on-device AI assistant.',
			logo: { src: './src/assets/logo.png', alt: 'Ganesha' },
			favicon: '/favicon.png',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/JonathanAriass/Ganesha' },
			],
			editLink: {
				baseUrl: 'https://github.com/JonathanAriass/ganesha-site/edit/main/',
			},
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ label: 'Getting Started', slug: 'getting-started' },
				{ label: 'Connecting', slug: 'connecting' },
				{ label: 'Querying', slug: 'querying' },
				{ label: 'Results & Editing', slug: 'results-editing' },
				{ label: 'AI Assistant', slug: 'ai-assistant' },
				{ label: 'Keyboard Shortcuts', slug: 'keyboard-shortcuts' },
			],
		}),
	],
});
