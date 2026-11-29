import type { Locale } from "./profile";

export const ui = {
	en: {
		sections: {
			about: "/about",
			impact: "/impact",
			experience: "/experience",
			stack: "/stack",
			projects: "/projects",
			contact: "/contact",
			journey: "/journey",
		},
		home: "/",
		journeyPath: "/journey",
		present: "Present",
		ongoing: "ongoing",
		current: "current",
		repo: "GitHub repository",
		live: "Live website",
		switchLanguage: "Switch to Portuguese",
		switchHint: "click me!",
		toggleMenu: "Toggle navigation menu",
		cvLabel: "Download CV (PDF)",
		contactLead: "Let's build something",
		contactTail: "together!",
		contactSub: "Open to a good conversation about backend, distributed systems or anything in between.",
		impactNote: "numbers from real production work",
		stackLabel: "Tech stack",
		scrollHint: "scroll to the side here",
	},
	"pt-BR": {
		sections: {
			about: "/sobre",
			impact: "/impacto",
			experience: "/experiência",
			stack: "/stack",
			projects: "/projetos",
			contact: "/contato",
			journey: "/jornada",
		},
		home: "/pt-BR",
		journeyPath: "/pt-BR/jornada",
		present: "Atual",
		ongoing: "em andamento",
		current: "atual",
		repo: "Repositório no GitHub",
		live: "Site ao vivo",
		switchLanguage: "Mudar para inglês",
		switchHint: "clique aqui!",
		toggleMenu: "Abrir/fechar menu de navegação",
		cvLabel: "Baixar currículo (PDF)",
		contactLead: "Vamos construir algo",
		contactTail: "juntos!",
		contactSub: "Sempre aberto a uma boa conversa sobre backend, sistemas distribuídos ou qualquer coisa no meio do caminho.",
		impactNote: "números de trabalho real em produção",
		stackLabel: "Tecnologias",
		scrollHint: "role para o lado aqui",
	},
} satisfies Record<Locale, unknown>;

export function getLocale(pathname: string): Locale {
	return pathname.startsWith("/pt-BR") ? "pt-BR" : "en";
}
