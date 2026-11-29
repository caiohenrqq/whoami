/**
 * Single source of truth for everything shown on the portfolio.
 * Both locales read from here, so EN and PT-BR can't drift apart.
 * Dates are "YYYY-MM"; `end: null` means "present".
 */

export type Locale = "en" | "pt-BR";
type Localized<T = string> = Record<Locale, T>;

export const CAREER_START = "2023-02";
export const BIRTH_DATE = "2004-03-09";

export const profile = {
	name: "Caio Henrique",
	fullName: "Caio Henrique Santana",
	role: { en: "Software Engineer", "pt-BR": "Engenheiro de Software" } as Localized,
	location: { en: "Brazil", "pt-BR": "Brasil" } as Localized,
	email: "caiohenrqq.profissional@gmail.com",
	github: "https://github.com/caiohenrqq",
	linkedin: "https://www.linkedin.com/in/caiohenrqq",
	whatsapp: "https://wa.me/5569992974079",
	cv: {
		en: "/cv/Caio_Henrique_Software_Engineer.pdf",
		"pt-BR": "/cv/Caio_Henrique_Engenheiro_de_Software.pdf",
	} as Localized,
	englishCertificate: "https://cert.efset.org/en/T4omaM",
	university: {
		name: "Uninter",
		url: "https://www.uninter.com/",
		degree: {
			en: "B.Sc. in Computer Science",
			"pt-BR": "Bacharelado em Ciência da Computação",
		} as Localized,
		expected: "2027-01",
	},
};

export interface Experience {
	company: string;
	url?: string;
	role: Localized;
	start: string;
	end: string | null;
	location: Localized;
	summary: Localized;
	highlights: Localized<string[]>;
	stack: string[];
}

export const experiences: Experience[] = [
	{
		company: "Celcoin",
		url: "https://www.celcoin.com.br/",
		role: { en: "Software Engineer", "pt-BR": "Engenheiro de Software" },
		start: "2026-04",
		end: null,
		location: { en: "Remote", "pt-BR": "Remoto" },
		summary: {
			en: "Brazilian fintech providing banking-as-a-service and payments infrastructure for other companies to build financial products on.",
			"pt-BR":
				"Fintech brasileira de infraestrutura financeira (banking-as-a-service e pagamentos) sobre a qual outras empresas constroem seus produtos financeiros.",
		},
		highlights: {
			en: [
				"Architected and implemented the migration of a 1,150-screen ASP.NET WebForms/.NET 1.1 platform to a React SPA and a C#/.NET 10 ASP.NET Core BFF on Azure, with OpenAPI contracts, corporate SSO, centralized authorization, and Azure Key Vault.",
				"Reworked a Node.js/TypeScript bank statement export into seven-day processing windows, eliminating upstream API timeouts and reliably processing 220K+ financial transactions.",
				"Diagnose and fix production failures across Java/Spring Boot and Node.js/TypeScript services on AWS, tracing asynchronous workflows through REST APIs, SQS/SNS, Lambda, ECS, PostgreSQL, DynamoDB, and external integrations using Datadog and CloudWatch.",
			],
			"pt-BR": [
				"Arquitetei e implementei a migração de uma plataforma com cerca de 1.150 telas em ASP.NET WebForms/.NET 1.1 para uma SPA em React e um BFF em C#/.NET 10 com ASP.NET Core na Azure, utilizando contratos OpenAPI, SSO corporativo, autorização centralizada e Azure Key Vault.",
				"Reestruturei uma exportação de extratos financeiros em Node.js/TypeScript para processamento em janelas de sete dias, eliminando timeouts em APIs externas e permitindo processar com confiabilidade mais de 220 mil transações financeiras.",
				"Diagnostico e corrijo falhas em produção em serviços Java/Spring Boot e Node.js/TypeScript executados na AWS, rastreando fluxos assíncronos por APIs REST, SQS/SNS, Lambda, ECS, PostgreSQL, DynamoDB e integrações externas com Datadog e CloudWatch.",
			],
		},
		stack: [
			"React",
			"C# / .NET 10",
			"ASP.NET Core",
			"Azure",
			"Java",
			"Spring Boot",
			"Node.js",
			"TypeScript",
			"AWS (SQS, SNS, Lambda, ECS)",
			"PostgreSQL",
			"DynamoDB",
			"Datadog",
			"CloudWatch",
			"OpenAPI",
		],
	},
	{
		company: "Unlockar",
		url: "https://unlockar.com.br/",
		role: { en: "Full Stack Developer", "pt-BR": "Desenvolvedor Full Stack" },
		start: "2025-11",
		end: "2026-04",
		location: { en: "Remote", "pt-BR": "Remoto" },
		summary: {
			en: "Vehicle intelligence SaaS built for real-time data aggregation, normalization, and SEO.",
			"pt-BR":
				"SaaS de inteligência veicular voltado à agregação de dados em tempo real, normalização e SEO.",
		},
		highlights: {
			en: [
				"Architected a full-stack platform using Next.js and Express in a monorepo, containerized with Docker and instrumented with Prometheus and Grafana for production observability.",
				"Redesigned the external API integration layer using Redis caching and request deduplication, reducing latency from 2.5s to 80ms (96%) and eliminating redundant third-party API calls.",
				"Implemented Stripe end to end, including Checkout, webhook handling for test and production environments, and internal integration documentation.",
			],
			"pt-BR": [
				"Estruturei uma plataforma full stack utilizando Next.js e Express em um monorepo, containerizada com Docker e instrumentada com Prometheus e Grafana para observabilidade em produção.",
				"Redesenhei a camada de integração com APIs externas utilizando cache com Redis e deduplicação de requisições, reduzindo a latência de 2,5s para 80ms (96%) e eliminando chamadas redundantes a provedores externos.",
				"Implementei a integração com Stripe de ponta a ponta, incluindo Checkout, tratamento de webhooks nos ambientes de teste e produção e documentação interna da integração.",
			],
		},
		stack: [
			"Next.js",
			"Express",
			"Node.js",
			"TypeScript",
			"Redis",
			"MongoDB",
			"Docker",
			"Nginx",
			"Stripe",
			"Prometheus",
			"Grafana",
		],
	},
	{
		company: "BuscaSim",
		role: { en: "Full Stack Developer", "pt-BR": "Desenvolvedor Full Stack" },
		start: "2025-02",
		end: "2025-11",
		location: { en: "Remote", "pt-BR": "Remoto" },
		summary: {
			en: "High-traffic vehicle lookup platform serving 500K+ users a day with detailed automotive information.",
			"pt-BR":
				"Plataforma de consultas veiculares de alto tráfego, atendendo mais de 500 mil usuários por dia com informações automotivas detalhadas.",
		},
		highlights: {
			en: [
				"Led development of an A/B testing platform for a product serving 500K+ users/day, building an analytics pipeline with the Google Analytics API and GCP, decision caching, and experiment observability, reducing manual experiment work by 90%.",
				"Standardized third-party integrations using the Strategy Pattern and request deduplication, ensuring single execution per provider call and saving approximately R$7K/month in operational costs.",
				"Diagnosed production performance bottlenecks and optimized the frontend build pipeline with Vite, reducing the JavaScript bundle from 5MB to 432KB and page load time from 5s to 1.5s.",
			],
			"pt-BR": [
				"Liderei o desenvolvimento de uma plataforma de testes A/B para um produto com mais de 500 mil usuários por dia, criando um pipeline analítico com Google Analytics API e GCP, cache de decisões e observabilidade dos experimentos, reduzindo em 90% o trabalho manual relacionado aos testes.",
				"Padronizei integrações com terceiros utilizando o Strategy Pattern e deduplicação de requisições, garantindo uma única execução por chamada ao provedor e gerando aproximadamente R$ 7 mil/mês em economia operacional.",
				"Identifiquei gargalos de performance em produção e otimizei o pipeline de frontend com Vite, reduzindo o bundle JavaScript de 5MB para 432KB e o tempo de carregamento de 5s para 1,5s.",
			],
		},
		stack: [
			"React",
			"Laravel",
			"PHP",
			"TypeScript",
			"MySQL",
			"Vite",
			"TanStack Query",
			"Google Analytics API",
			"Google Cloud Platform",
			"Docker",
		],
	},
	{
		company: "Prefeitura Municipal de Ji-Paraná",
		role: { en: "Software Developer", "pt-BR": "Desenvolvedor de Software" },
		start: "2023-02",
		end: "2025-01",
		location: { en: "Ji-Paraná, Brazil", "pt-BR": "Ji-Paraná, RO" },
		summary: {
			en: "Municipal government IT team supporting every department of the city hall.",
			"pt-BR":
				"Equipe de TI da prefeitura, atendendo todas as secretarias e setores municipais.",
		},
		highlights: {
			en: [
				"Developed a web-based IT ticket management system using Node.js, Express, React, PostgreSQL on AWS RDS, and a Linux VPS, replacing spreadsheet workflows and reducing manual operational work by 90%.",
				"Automated computer diagnostics and maintenance with Python scripts, standardizing support procedures and reducing routine tasks from 20 to 5 minutes.",
				"Implemented a CI/CD pipeline with GitHub Actions for automated build and deployment, eliminating manual releases and reducing average deployment time from 16 to 4 minutes.",
			],
			"pt-BR": [
				"Desenvolvi um sistema web de gestão de chamados de TI utilizando Node.js, Express, React, PostgreSQL no AWS RDS e uma VPS Linux, substituindo processos baseados em planilhas e reduzindo em 90% o trabalho operacional manual.",
				"Automatizei diagnósticos e manutenção de computadores com scripts Python, padronizando procedimentos de suporte e reduzindo tarefas rotineiras de 20 para 5 minutos.",
				"Implementei um pipeline de CI/CD com GitHub Actions para build e deploy automatizados, eliminando releases manuais e reduzindo o tempo médio de implantação de 16 para 4 minutos.",
			],
		},
		stack: [
			"Node.js",
			"Express",
			"React",
			"PostgreSQL",
			"AWS RDS",
			"Linux",
			"Python",
			"GitHub Actions",
		],
	},
];

export interface ImpactStat {
	value: number;
	prefix?: string;
	suffix: string;
	label: Localized;
	where: string;
}

/** Headline numbers, all taken from the CV. */
export const impact: ImpactStat[] = [
	{
		value: 220,
		suffix: "K+",
		label: {
			en: "financial transactions exported without a timeout",
			"pt-BR": "transações financeiras exportadas sem timeout",
		},
		where: "Celcoin",
	},
	{
		value: 1150,
		suffix: "",
		label: {
			en: "legacy screens in a .NET 1.1 → React migration",
			"pt-BR": "telas legadas numa migração .NET 1.1 → React",
		},
		where: "Celcoin",
	},
	{
		value: 96,
		suffix: "%",
		label: {
			en: "less latency (2.5s → 80ms) with Redis",
			"pt-BR": "menos latência (2,5s → 80ms) com Redis",
		},
		where: "Unlockar",
	},
	{
		value: 500,
		suffix: "K+",
		label: {
			en: "daily users on an A/B testing platform I led",
			"pt-BR": "usuários/dia numa plataforma de testes A/B que liderei",
		},
		where: "BuscaSim",
	},
];

export const skills: { group: Localized; items: string[] }[] = [
	{
		group: { en: "languages", "pt-BR": "linguagens" },
		items: ["Java", "TypeScript", "JavaScript", "PHP", "C#"],
	},
	{
		group: { en: "backend", "pt-BR": "backend" },
		items: [
			"Spring Boot",
			"Node.js",
			"NestJS",
			"Express",
			"Laravel",
			".NET",
			"REST APIs",
			"Microservices",
		],
	},
	{
		group: { en: "frontend", "pt-BR": "frontend" },
		items: ["React", "Next.js"],
	},
	{
		group: { en: "data", "pt-BR": "dados" },
		items: ["PostgreSQL", "MongoDB", "MySQL", "DynamoDB", "Redis"],
	},
	{
		group: { en: "cloud & devops", "pt-BR": "cloud & devops" },
		items: [
			"AWS",
			"Azure",
			"Docker",
			"SQS",
			"SNS",
			"Lambda",
			"ECS",
			"S3",
			"CI/CD",
			"GitHub Actions",
		],
	},
	{
		group: { en: "observability", "pt-BR": "observabilidade" },
		items: ["Datadog", "CloudWatch", "Prometheus", "Grafana"],
	},
	{
		group: { en: "testing", "pt-BR": "testes" },
		items: ["Jest", "Playwright", "Pest"],
	},
];

export interface Project {
	title: Localized;
	date: string | null;
	description: Localized;
	stack: string[];
	repository: string;
	website?: string;
}

export const projects: Project[] = [
	{
		title: { en: "Energy Bill Extractor", "pt-BR": "Energy Bill Extractor" },
		date: "2026-03",
		description: {
			en: "Full-stack monorepo that extracts structured data from energy bill PDFs with LLMs, persists processing attempts, and exposes dashboards plus documented OpenAPI/Swagger APIs.",
			"pt-BR":
				"Monorepo full stack que extrai dados estruturados de PDFs de contas de energia com LLMs, persiste tentativas de processamento e expõe dashboards e APIs OpenAPI/Swagger documentadas.",
		},
		stack: [
			"NestJS",
			"Fastify",
			"TypeScript",
			"PostgreSQL",
			"Prisma",
			"React",
			"Vite",
			"Tailwind CSS",
			"OpenAI API",
			"OpenAPI/Swagger",
			"Docker",
			"Jest",
		],
		repository: "https://github.com/caiohenrqq/lumi-energy-bill-extractor",
		website: "https://lumi-energy-bill-extractor-api.vercel.app/",
	},
	{
		title: { en: "EloNew", "pt-BR": "EloNew" },
		date: "2026-03",
		description: {
			en: "League of Legends boosting marketplace: NestJS API, Next.js web app, BullMQ workers for payment webhooks and balance release, RBAC, and atomic order state transitions.",
			"pt-BR":
				"Marketplace de elojob de League of Legends: API em NestJS, web em Next.js, workers BullMQ para webhooks de pagamento e liberação de saldo, RBAC e transições de estado atômicas nos pedidos.",
		},
		stack: [
			"NestJS",
			"Fastify",
			"Next.js",
			"TypeScript",
			"PostgreSQL",
			"Prisma",
			"BullMQ",
			"Redis",
			"Docker",
		],
		repository: "https://github.com/caiohenrqq/elonew",
	},
	{
		title: { en: "This portfolio", "pt-BR": "Este portfólio" },
		date: null,
		description: {
			en: "The site you're on. Bilingual, statically generated, and animated without getting in the way. Built with <3.",
			"pt-BR":
				"O site em que você está. Bilíngue, gerado estaticamente e animado sem atrapalhar. Feito com <3.",
		},
		stack: ["Astro", "React", "TypeScript", "Tailwind CSS", "GSAP", "Lenis", "Vercel"],
		repository: "https://github.com/caiohenrqq/whoami",
	},
	{
		title: {
			en: "Tractian landing page clone",
			"pt-BR": "Clone da landing page da Tractian",
		},
		date: "2026-01",
		description: {
			en: "Clone of Tractian's Plant Manager landing page with responsive UI, reusable feature modules, and i18n support for localized content.",
			"pt-BR":
				"Clone da landing page Plant Manager da Tractian com UI responsiva, módulos reutilizáveis e suporte a i18n para conteúdo localizado.",
		},
		stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Headless UI", "Biome"],
		repository: "https://github.com/caiohenrqq/plant-manager-tractian-web-challenge",
		website:
			"https://plant-manager-tractian-web-challeng.vercel.app/en/who-we-serve/plant-manager",
	},
	{
		title: { en: "AcademicHub", "pt-BR": "AcademicHub" },
		date: "2024-12",
		description: {
			en: "Real-time chat app for university communities, where students create topics, send messages, and join discussions.",
			"pt-BR":
				"Aplicativo de chat em tempo real para comunidades universitárias, onde estudantes criam tópicos, enviam mensagens e participam de discussões.",
		},
		stack: ["React", "Ionic", "Firebase", "Firestore", "TypeScript"],
		repository: "https://github.com/caiohenrqq/AcademicHub",
		website: "https://academichub-eight.vercel.app",
	},
];

/* ---------- date helpers (evaluated at build time) ---------- */

const intlLocale: Record<Locale, string> = { en: "en-US", "pt-BR": "pt-BR" };

function parseYearMonth(value: string) {
	const [year, month] = value.split("-").map(Number);
	return { year, month };
}

export function formatYearMonth(value: string, locale: Locale) {
	const { year, month } = parseYearMonth(value);
	const label = new Intl.DateTimeFormat(intlLocale[locale], {
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(Date.UTC(year, month - 1, 1)));
	return label.replace(".", "").replace(" de ", " ");
}

function monthsBetween(start: string, end: string | null) {
	const a = parseYearMonth(start);
	const now = new Date();
	const b = end
		? parseYearMonth(end)
		: { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1 };
	// Count both the first and the last month, as LinkedIn does.
	return Math.max(1, (b.year - a.year) * 12 + (b.month - a.month) + 1);
}

export function formatDuration(start: string, end: string | null, locale: Locale) {
	const total = monthsBetween(start, end);
	const years = Math.floor(total / 12);
	const months = total % 12;
	const words =
		locale === "pt-BR"
			? { y: ["ano", "anos"], m: ["mês", "meses"] }
			: { y: ["yr", "yrs"], m: ["mo", "mos"] };
	const parts: string[] = [];
	if (years) parts.push(`${years} ${words.y[years > 1 ? 1 : 0]}`);
	if (months) parts.push(`${months} ${words.m[months > 1 ? 1 : 0]}`);
	return parts.join(" ");
}

/** Whole years between a "YYYY-MM-DD" date and `today`. */
export function ageFrom(birthDate: string, today = new Date()) {
	const [year, month, day] = birthDate.split("-").map(Number);
	let age = today.getUTCFullYear() - year;
	const hadBirthday =
		today.getUTCMonth() + 1 > month ||
		(today.getUTCMonth() + 1 === month && today.getUTCDate() >= day);
	if (!hadBirthday) age -= 1;
	return age;
}

export function yearsOfExperience() {
	return Math.floor(monthsBetween(CAREER_START, null) / 12);
}

export const currentJob = experiences.find((job) => job.end === null) ?? experiences[0];
