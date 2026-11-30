export type ProfileProject = {
	title: string
	description: string
	href?: string
	tags: string[]
}

export type ProfileJob = {
	place: string
	period: string
	summary: string
}

export type ProfileLink = {
	label: string
	href: string
}

export type Profile = {
	name: string
	/** Canonical origin: the base for Open Graph URLs, baked in at build time. */
	site: string
	handle: string
	role: string
	/** One line under the name in the hero. */
	tagline: string
	/** The giant statement right after the dive into the monitor. */
	statement: string
	/** The giant statement of the finale, before the credits. */
	footerStatement: string
	about: string
	location: string
	languages: string[]
	/** Newest first; the same entries as the owner's resume. */
	experience: ProfileJob[]
	/** Used in real work today. */
	skills: string[]
	/** In progress; leave empty when nothing is. */
	learning: string[]
	lookingFor: string[]
	now: string
	/** Only projects that exist and have a live demo. */
	projects: ProfileProject[]
	links: ProfileLink[]
}

export const profile: Profile = {
	name: 'Dmitriy Gorbunov',
	site: 'https://zver1ch.dev',
	handle: 'Zver1ch',
	role: 'Frontend developer',
	tagline: 'Building interfaces with React and Next.js. Supervised by a cat.',
	statement: 'I build layouts. The cat sits on them.',
	footerStatement: "Let's build something. The cat approves.",
	about: 'I build web interfaces with React, Next.js and TypeScript. Started with HTML and CSS layouts for freelance clients, then joined a product team.',
	location: 'Remote',
	languages: ['RU', 'EN'],
	experience: [
		{
			place: 'Commercial project under NDA',
			period: 'Sep – Nov 2026',
			summary:
				'A photo and video generation service built by a team of ten. Moved the home page and other sections from jQuery to Next.js with the App Router and TypeScript, and took the home page from the red zone to a Lighthouse performance score of 90+. After the move I built new features with React Hook Form and RTK Query, kept the interface translated into several languages, wrote end-to-end tests in Playwright and set up the Docker build. Weekly sprints, code review, two testers.',
		},
		{
			place: 'Freelance',
			period: '2025 – 2026',
			summary:
				'About a year of work for clients from freelance marketplaces and people I know: landing pages built from Figma mockups, new features for existing sites in plain HTML and CSS, React and Next.js, fixes in legacy code and Safari layout bugs.',
		},
	],
	skills: [
		'HTML',
		'CSS',
		'SCSS',
		'CSS Modules',
		'Tailwind CSS',
		'JavaScript',
		'TypeScript',
		'React',
		'Next.js',
		'Redux Toolkit',
		'RTK Query',
		'React Hook Form',
		'Vitest',
		'Playwright',
		'Git',
		'Docker',
		'Figma',
		'Claude Code',
	],
	learning: [],
	lookingFor: ['Junior frontend roles', 'Internships'],
	now: 'Open to full-time remote work',
	projects: [],
	links: [
		{ label: 'GitHub', href: 'https://github.com/Zver1ch' },
		{ label: 'Telegram', href: 'https://t.me/Zver1ch' },
	],
}
