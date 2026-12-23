import {
	Briefcase,
	Building,
	Bot,
	Code,
	Calculator,
	FileText,
	Globe,
	LayoutGrid,
	Mail,
	Rocket,
	School,
	ShoppingCart,
	Star,
	TrendingUp,
	Workflow,
	Award
} from 'lucide-svelte';
import { safeUrl } from '$lib/utils/url';

export type IconComponent = typeof Code;

export type SocialLink = { label: string; url: string };

export const iconRegistry = {
	award: Award,
	briefcase: Briefcase,
	building: Building,
	bot: Bot,
	calculator: Calculator,
	code: Code,
	fileText: FileText,
	globe: Globe,
	layoutGrid: LayoutGrid,
	mail: Mail,
	rocket: Rocket,
	school: School,
	shoppingCart: ShoppingCart,
	star: Star,
	trendingUp: TrendingUp,
	workflow: Workflow
} as const;

export type IconKey = keyof typeof iconRegistry;

export type ContentBlock =
	| { type: 'text'; value: string }
	| { type: 'image'; value: string; caption?: string }
	| { type: 'heading'; value: string }
	| { type: 'code'; value: string };

export type RawNavigationItem = {
	id: string;
	label: string;
	iconKey: IconKey;
	path: string;
};

export type RawPersonalInfo = {
	name: string;
	role: string;
	email: string;
	phone: string;
	location: string;
	profileImage: string;
	cvFile: string;
	availability?: string;
	tagline?: string;
	socials?: SocialLink[];
	bio?: string;
};

export type RawTechStack = {
	name: string;
	category: string;
};

export type RawExperience = {
	company: string;
	role: string;
	duration: string;
	iconKey: IconKey;
	current?: boolean;
	achievements?: string[];
	desc?: string;
	techStack?: string[];
};

export type RawFutureGoal = {
	id: number;
	title: string;
	desc: string;
	iconKey: IconKey;
	gradient: string;
	timeline: string;
	goals: string[];
};

export type RawPortfolioProject = {
	id: string;
	category: string;
	title: string;
	description: string;
	link: string;
	iconKey: IconKey;
	gradient: string;
	tags: string[];
	features: Array<{ title: string; desc: string }>;
	fullDescription: string;
	date: string;
	techStack: string[];
	stats: Array<{ label: string; value: string }>;
	coverImage?: string;
};

export type RawBlogPost = {
	id: number;
	title: string;
	excerpt: string;
	date: string;
	author: string;
	tags: string[];
	readingTime: string;
	gradient: string;
	iconKey: IconKey;
	content: ContentBlock[];
	coverImage?: string;
};

export type RawSiteContent = {
	navigationItems: RawNavigationItem[];
	personalInfo: RawPersonalInfo;
	techStacks: RawTechStack[];
	skills: string[];
	experience: RawExperience[];
	futureGoals: RawFutureGoal[];
	portfolioProjects: RawPortfolioProject[];
	blogPosts: RawBlogPost[];
};

export type ResolvedNavigationItem = Omit<RawNavigationItem, 'iconKey'> & {
	icon: IconComponent;
};

export type ResolvedExperience = Omit<RawExperience, 'iconKey'> & {
	icon: IconComponent;
};

export type ResolvedFutureGoal = Omit<RawFutureGoal, 'iconKey'> & {
	icon: IconComponent;
};

export type ResolvedPortfolioProject = Omit<RawPortfolioProject, 'iconKey'> & {
	icon: IconComponent;
};

export type ResolvedBlogPost = Omit<RawBlogPost, 'iconKey'> & {
	icon: IconComponent;
};

export type ResolvedSiteContent = {
	navigationItems: ResolvedNavigationItem[];
	personalInfo: RawPersonalInfo;
	techStacks: RawTechStack[];
	skills: string[];
	experience: ResolvedExperience[];
	futureGoals: ResolvedFutureGoal[];
	portfolioProjects: ResolvedPortfolioProject[];
	blogPosts: ResolvedBlogPost[];
};

const fallbackSiteContent = {
	navigationItems: [
		{ id: 'about', label: 'About', iconKey: 'code', path: '/#about' },
		{ id: 'projects', label: 'Projects', iconKey: 'layoutGrid', path: '/#projects' },
		{ id: 'portfolio', label: 'Portfolio', iconKey: 'star', path: '/portfolio' },
		{ id: 'experience', label: 'Experience', iconKey: 'briefcase', path: '/#experience' },
		{ id: 'skills', label: 'Skills', iconKey: 'award', path: '/#skills' },
		{ id: 'future', label: 'Future', iconKey: 'rocket', path: '/#future' },
		{ id: 'contact', label: 'Contact', iconKey: 'mail', path: '/#contact' },
		{ id: 'blog', label: 'Blog', iconKey: 'fileText', path: '/blog' }
	],
	personalInfo: {
		name: 'Arya',
		role: 'Software Engineer & Backend Developer',
		email: 'aryanattapt@gmail.com',
		phone: '+62 813-8080-1234',
		location: 'Jakarta, Indonesia',
		profileImage: '/pasfoto.jpg',
		cvFile: '/CV.pdf'
	},
	techStacks: [
		{ name: 'Java/Spring MVC', category: 'Backend' },
		{ name: 'Node.js', category: 'Backend' },
		{ name: 'React/Next.js', category: 'Frontend' },
		{ name: 'JSP', category: 'Frontend' },
		{ name: 'Golang', category: 'Backend' },
		{ name: 'PHP / Codeigniter', category: 'Backend' },
		{ name: 'Docker', category: 'DevOps' },
		{ name: 'PostgreSQL', category: 'Database' },
		{ name: 'Oracle SQL', category: 'Database' },
		{ name: 'MySQL', category: 'Database' },
		{ name: 'MongoDB', category: 'Database' },
		{ name: 'Redis', category: 'Database' },
		{ name: 'Nginx', category: 'DevOps' },
		{ name: 'API Gateway', category: 'DevOps' },
		{ name: 'CI/CD', category: 'DevOps' },
		{ name: 'Github', category: 'Version Control' },
		{ name: 'Bitbucket', category: 'Version Control' },
		{ name: 'SAP R/3', category: 'ERP' }
	],
	skills: [
		'Full Stack Development',
		'Business Analyst',
		'Analytical and Problem Solving',
		'Team Collaboration',
		'Time Management',
		'Team Lead',
		'Project Management'
	],
	experience: [
		{
			company: 'PT. Mayora Indah TBK',
			role: 'Backend Developer',
			duration: 'Jan 2023 - Present',
			iconKey: 'building',
			current: true,
			achievements: [
				'Developed backend services for SAP R/3 data retrieval using Java Spring MVC',
				"Integrated Danamon's third-party services for Mayora Canteen Project",
				'Built REST APIs transaction processes',
				'Designed new REST API for in-house module transaction handling'
			],
			techStack: [
				'Node.js',
				'PostgreSQL',
				'Oracle SQL',
				'Kafka',
				'Java Spring MVC',
				'Docker',
				'Redis'
			]
		},
		{
			company: 'PT. Mayora Indah TBK',
			role: 'Fullstack Web Developer',
			duration: 'Sep 2019 - Jan 2023',
			iconKey: 'building',
			achievements: [
				'Optimized system performance and resolved critical bugs',
				'Developed APIs for SAP R/3 transactions (PO, GR, SO, DO, GI, SPE, Billing)',
				'Built SAP Sales and Distribution (SD) module',
				'Mentored intern developers and conducted weekly progress meetings'
			],
			techStack: ['SAP R/3', 'Oracle SQL', 'Java Spring MVC', 'JSP']
		},
		{
			company: 'PT. Granary Indonesia Property Services',
			role: 'Web Developer Intern',
			duration: 'Aug 2018 - Nov 2018',
			iconKey: 'building',
			desc: 'Developed a web-based client and property management system using CodeIgniter 3 Framework with MySQL database integration and responsive frontend design.',
			techStack: ['CodeIgniter 3', 'MySQL', 'HTML', 'CSS', 'jQuery']
		}
	],
	futureGoals: [
		{
			id: 1,
			title: 'Techpreneurship',
			desc: 'Launch a technology startup focused on solving real-world problems through innovative software solutions and automation platforms.',
			iconKey: 'globe',
			gradient: 'from-blue-500 to-cyan-600',
			timeline: 'Coming Soon',
			goals: [
				'Develop SaaS automation platform',
				'Build international client base',
				'Create scalable business model',
				'Establish tech company presence'
			]
		},
		{
			id: 3,
			title: 'Investment & Fintech Innovation',
			desc: 'Combine technical expertise with financial knowledge to create innovative fintech solutions and build a diversified investment portfolio.',
			iconKey: 'trendingUp',
			gradient: 'from-green-500 to-emerald-600',
			timeline: 'Coming Soon',
			goals: [
				'Develop fintech applications',
				'Build automated trading systems',
				'Create investment analysis tools',
				'Establish financial independence'
			]
		}
	],
	portfolioProjects: [
		{
			id: 'btb-school',
			category: 'Web Development',
			title: 'Bina Tunas Bangsa School',
			description:
				'Modern school landing page with comprehensive features for student registration, School tours, and content management. Built with responsive design and user-friendly interface.',
			link: 'https://btbschool.org',
			iconKey: 'school',
			gradient: 'from-emerald-500 to-blue-600',
			tags: ['Education', 'Landing Page', 'CMS', 'Registration'],
			features: [
				{
					title: 'Online registration system',
					desc: 'Digital enrollment flow for new students with automated PDF generation.'
				},
				{
					title: 'School tour',
					desc: 'Interactive virtual tour of school facilities and classrooms.'
				},
				{
					title: 'Bulletin spotlight',
					desc: 'Custom role-based access for teachers to update school news.'
				},
				{
					title: 'Content management system',
					desc: 'Dynamic CMS for real-time bulletins and spotlight updates.'
				}
			],
			fullDescription:
				'Modern school landing page with comprehensive features for student registration, School tours, and content management. Built with responsive design and user-friendly interface.',
			date: '2024-05',
			techStack: ['SvelteKit', 'Tailwind CSS', 'Directus CMS', 'PostgreSQL'],
			stats: [
				{ label: 'Performance', value: '98/100' },
				{ label: 'Registration', value: '+45%' },
				{ label: 'Load Time', value: '<1.2s' }
			]
		},
		{
			id: 'shophub',
			category: 'Web Development',
			title: 'ShopHub E-commerce (Prototype)',
			description:
				'A modern e-commerce platform with comprehensive shopping features, user management, and secure payment integration. Built with scalable architecture and responsive design.',
			link: 'https://shophub.aryanattapt.my.id',
			iconKey: 'shoppingCart',
			gradient: 'from-blue-500 to-purple-600',
			tags: ['E-commerce', 'React', 'Node.js', 'Payment Gateway'],
			features: [
				{
					title: 'Product catalog management',
					desc: 'Real-time stock synchronization across multiple warehouses.'
				},
				{
					title: 'Shopping cart & checkout',
					desc: 'A modern e-commerce platform with comprehensive shopping features.'
				},
				{
					title: 'User authentication',
					desc: 'Secure multi-factor authentication for customer accounts.'
				},
				{
					title: 'Payment integration',
					desc: 'Integration with Midtrans for seamless payment processing.'
				}
			],
			fullDescription:
				'A modern e-commerce platform with comprehensive shopping features, user management, and secure payment integration. Built with scalable architecture and responsive design.',
			date: '2024-02',
			techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis'],
			stats: [
				{ label: 'Throughput', value: '5k req/s' },
				{ label: 'User Retention', value: '32%' },
				{ label: 'Sync Speed', value: 'Real-time' }
			]
		},
		{
			id: 'cv-builder',
			category: 'Web Development',
			title: 'CV Builder',
			description:
				'An intuitive CV builder application that helps users create professional resumes with customizable templates, real-time preview, and export functionality.',
			link: 'https://cvbuilder.aryanattapt.my.id',
			iconKey: 'fileText',
			gradient: 'from-green-500 to-teal-600',
			tags: ['Productivity', 'React', 'PDF Export', 'Templates'],
			features: [
				{
					title: 'Multiple CV templates',
					desc: 'An intuitive CV builder application that helps users create professional resumes.'
				},
				{
					title: 'Real-time preview',
					desc: 'Users can see changes instantly while building their resume.'
				},
				{
					title: 'PDF export functionality',
					desc: 'One-click export to high-quality PDF documents.'
				},
				{
					title: 'Responsive design',
					desc: 'Optimized for both mobile and desktop resume creation.'
				}
			],
			fullDescription:
				'An intuitive CV builder application that helps users create professional resumes with customizable templates, real-time preview, and export functionality.',
			date: '2023-11',
			techStack: ['React', 'CSS', 'Vite', 'JS-PDF'],
			stats: [
				{ label: 'Templates', value: '10+' },
				{ label: 'Format', value: 'PDF' },
				{ label: 'Speed', value: 'Instant' }
			]
		},
		{
			id: 'ai-bot',
			category: 'Automation',
			title: 'AI Chat Bot',
			description:
				'A GPT-5 Mini-powered Telegram chatbot delivering conversational AI support and answering user questions intelligently.',
			link: '#',
			iconKey: 'bot',
			gradient: 'from-purple-500 to-pink-600',
			tags: ['AI', 'Telegram Bot', 'GPT-5 Mini', 'n8n', 'Natural Language'],
			features: [
				{
					title: 'GPT-5 Mini integration',
					desc: "Natural conversation flow using OpenAI's latest models."
				},
				{
					title: 'Natural conversation flow',
					desc: 'Intelligent chatbot delivering conversational AI support.'
				},
				{
					title: 'Multi-language support',
					desc: 'Automatically detects and responds in multiple languages.'
				},
				{
					title: 'Context-aware responses',
					desc: 'Remembers previous parts of the conversation.'
				},
				{
					title: '24/7 availability',
					desc: 'Answering user questions intelligently around the clock.'
				}
			],
			fullDescription:
				'A GPT-5 Mini-powered Telegram chatbot delivering conversational AI support and answering user questions intelligently.',
			date: '2025-01',
			techStack: ['n8n', 'Telegram API', 'OpenAI GPT-5 Mini'],
			stats: [
				{ label: 'AI Accuracy', value: '92%' },
				{ label: 'Response Time', value: '<800ms' },
				{ label: 'Availability', value: '24/7' }
			]
		},
		{
			id: 'expense-tracker',
			category: 'Automation',
			title: 'Personal Expense Tracker Bot',
			description:
				'Telegram expense tracker with MongoDB integration, smart analytics, and upcoming features like editable entries and automated PDF reports',
			link: '#',
			iconKey: 'calculator',
			gradient: 'from-emerald-500 to-blue-600',
			tags: ['Finance', 'Telegram Bot', 'MongoDB', 'Analytics', 'Automation'],
			features: [
				{
					title: 'Add Expense Feature',
					desc: 'Track your expenses easily by entering amount and description.'
				},
				{
					title: 'Edit/Delete Expense',
					desc: 'Manage your expense history with smart deletion tools.'
				},
				{
					title: 'View Summary',
					desc: 'Analytics and automated reports for daily/weekly/monthly views.'
				},
				{
					title: 'PDF Reports',
					desc: 'Automated monthly report (PDF) delivered via email.'
				}
			],
			fullDescription:
				'Telegram expense tracker with MongoDB integration, smart analytics, and upcoming features like editable entries and automated PDF reports',
			date: '2024-10',
			techStack: ['n8n', 'Telegram API', 'MongoDB', 'Cron Jobs'],
			stats: [
				{ label: 'Storage', value: 'MongoDB' },
				{ label: 'Uptime', value: '100%' },
				{ label: 'Features', value: '8+' }
			]
		}
	],
	blogPosts: [
		{
			id: 1,
			title: 'Mastering Svelte 5 Runes: A Complete Guide',
			excerpt: 'Deep dive into the new reactivity system and how it transforms state management.',
			date: '2025-03-15',
			author: 'Arya',
			tags: ['Svelte', 'WebDev', 'Frontend'],
			readingTime: '8 min',
			gradient: 'from-orange-500 to-red-600',
			iconKey: 'code',
			content: [
				{
					type: 'text',
					value:
						'Svelte 5 introduces a revolutionary approach to reactivity with **Runes**. Unlike Svelte 3 and 4 which relied on compiler tricks like `$:` labels, Svelte 5 uses explicit function calls to handle state, leading to more predictable and explicit code.'
				},
				{
					type: 'image',
					value: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070',
					caption: 'Visualizing reactivity in modern frameworks'
				},
				{ type: 'heading', value: 'Why Runes?' },
				{
					type: 'text',
					value:
						'The primary motivation for runes is **composability**. With runes, reactivity is no longer bound to the `.svelte` file context. You can handle state in standard `.js` or `.ts` files, making it incredibly easy to share logic between components.'
				},
				{
					type: 'code',
					value:
						"let count = $state(0);\nlet double = $derived(count * 2);\n\n$effect(() => {\n  console.log('Count updated:', count);\n});"
				},
				{
					type: 'text',
					value:
						'This change brings Svelte closer to the mental models of other modern frameworks like Solid or Vue (specifically the Composition API), but with the signature simplicity Svelte is known for.'
				}
			]
		},
		{
			id: 2,
			title: 'Building Scalable Automations with n8n',
			excerpt: 'Best practices for multi-platform expense tracking and smart analytics.',
			date: '2025-02-28',
			author: 'Arya',
			tags: ['Automation', 'n8n', 'DevOps'],
			readingTime: '12 min',
			gradient: 'from-purple-500 to-indigo-600',
			iconKey: 'workflow',
			content: [
				{
					type: 'text',
					value:
						"Automating workflows is more than just connecting APIs; it's about building resilient systems that can handle failures gracefully. In this post, I'll walk through my approach to building a personal expense tracker using **n8n**."
				},
				{ type: 'heading', value: 'The Architecture' },
				{
					type: 'text',
					value:
						'I used n8n as the orchestration engine, Telegram as the user interface, and MongoDB as the database. This stack allows for rapid iteration and self-hosting, ensuring complete control over my data.'
				},
				{
					type: 'image',
					value: 'https://images.unsplash.com/photo-1518433278981-2a2df1486da3?q=80&w=2070',
					caption: 'A typical n8n workflow canvas'
				}
			]
		}
	]
} satisfies RawSiteContent;

export const contentDefaults = {
	availability: 'Available for new projects',
	tagline:
		'Code is not just instructions for machines, but a tool to empower human potential through intelligent automation.'
} as const;

export const resolveIcon = (iconKey?: IconKey | null): IconComponent => {
	if (!iconKey) return Code;
	return iconRegistry[iconKey] ?? Code;
};

function warnDev(message: string) {
	if (import.meta.env.DEV) console.warn(`[site] ${message}`);
}

function normalizeSocials(value: unknown): SocialLink[] | undefined {
	if (!Array.isArray(value)) return undefined;
	const valid: SocialLink[] = [];
	for (const raw of value.slice(0, 8)) {
		if (typeof raw !== 'object' || raw === null) {
			warnDev('dropped malformed social link');
			continue;
		}
		const record = raw as Record<string, unknown>;
		const label = typeof record.label === 'string' ? record.label.trim() : '';
		const url =
			typeof record.url === 'string' ? safeUrl(record.url, { allowRelative: false }) : null;
		if (!label || label.length > 40 || !url) {
			warnDev('dropped invalid social link');
			continue;
		}
		valid.push({ label, url });
	}
	return valid;
}

function normalizeNavigationPath(path: unknown): string {
	const candidate = safeUrl(path);
	if (
		!candidate ||
		!candidate.startsWith('/') ||
		candidate.startsWith('//') ||
		candidate.includes('[') ||
		candidate.includes(']')
	) {
		return '/';
	}
	return candidate;
}

function normalizePersonalInfo(info: RawPersonalInfo): RawPersonalInfo {
	return {
		...info,
		availability: typeof info.availability === 'string' ? info.availability : undefined,
		tagline: typeof info.tagline === 'string' ? info.tagline : undefined,
		bio: typeof info.bio === 'string' ? info.bio : undefined,
		socials: normalizeSocials(info.socials),
		profileImage: safeUrl(info.profileImage) ?? '',
		cvFile: safeUrl(info.cvFile) ?? ''
	};
}

function normalizeContentBlock(block: ContentBlock): ContentBlock {
	if (!block || typeof block !== 'object') return { type: 'text', value: '' };
	if (block.type === 'image') {
		return {
			type: 'image',
			value: safeUrl(block.value) ?? '',
			caption: typeof block.caption === 'string' ? block.caption : undefined
		};
	}
	if (block.type === 'heading' || block.type === 'code' || block.type === 'text') {
		return { type: block.type, value: typeof block.value === 'string' ? block.value : '' };
	}
	return { type: 'text', value: '' };
}

export function resolveSiteContent(content: RawSiteContent): ResolvedSiteContent {
	return {
		navigationItems: content.navigationItems.map((item) => ({
			...item,
			path: normalizeNavigationPath(item.path),
			icon: resolveIcon(item.iconKey)
		})),
		personalInfo: normalizePersonalInfo(content.personalInfo),
		techStacks: content.techStacks,
		skills: content.skills,
		experience: content.experience.map((item) => ({
			...item,
			icon: resolveIcon(item.iconKey)
		})),
		futureGoals: content.futureGoals.map((item) => ({
			...item,
			icon: resolveIcon(item.iconKey)
		})),
		portfolioProjects: content.portfolioProjects.map((item) => ({
			...item,
			icon: resolveIcon(item.iconKey),
			link: safeUrl(item.link) ?? '#',
			coverImage: safeUrl(item.coverImage) ?? undefined
		})),
		blogPosts: content.blogPosts.map((item) => ({
			...item,
			icon: resolveIcon(item.iconKey),
			coverImage: safeUrl(item.coverImage) ?? undefined,
			content: Array.isArray(item.content) ? item.content.map(normalizeContentBlock) : []
		}))
	};
}

export function coerceSiteContent(content?: Partial<RawSiteContent> | null): RawSiteContent {
	if (!content) return fallbackSiteContent;

	return {
		navigationItems: content.navigationItems ?? fallbackSiteContent.navigationItems,
		personalInfo: content.personalInfo ?? fallbackSiteContent.personalInfo,
		techStacks: content.techStacks ?? fallbackSiteContent.techStacks,
		skills: content.skills ?? fallbackSiteContent.skills,
		experience: content.experience ?? fallbackSiteContent.experience,
		futureGoals: content.futureGoals ?? fallbackSiteContent.futureGoals,
		portfolioProjects: content.portfolioProjects ?? fallbackSiteContent.portfolioProjects,
		blogPosts: content.blogPosts ?? fallbackSiteContent.blogPosts
	};
}

export { fallbackSiteContent };
