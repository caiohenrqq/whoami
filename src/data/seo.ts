import { currentJob, type Locale, profile, skills } from "./profile";

export const SITE_URL = "https://caiohenrique.vercel.app";

export const homeAlternates = [
	{ hrefLang: "en", path: "/" },
	{ hrefLang: "pt-BR", path: "/pt-BR" },
	{ hrefLang: "x-default", path: "/" },
];

export const journeyAlternates = [
	{ hrefLang: "en", path: "/journey" },
	{ hrefLang: "pt-BR", path: "/pt-BR/jornada" },
	{ hrefLang: "x-default", path: "/journey" },
];

/** Build date, so search engines see when the profile last changed. */
const lastModified = new Date().toISOString();

export function personSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		"@id": `${SITE_URL}/#caio-henrique`,
		name: profile.name,
		alternateName: profile.fullName,
		givenName: "Caio Henrique",
		familyName: "Santana",
		url: SITE_URL,
		image: `${SITE_URL}/og.png`,
		email: `mailto:${profile.email}`,
		jobTitle: currentJob.role.en,
		worksFor: {
			"@type": "Organization",
			name: currentJob.company,
			url: currentJob.url,
		},
		alumniOf: {
			"@type": "CollegeOrUniversity",
			name: "Centro Universitário Internacional UNINTER",
			url: profile.university.url,
		},
		nationality: { "@type": "Country", name: "Brazil" },
		address: {
			"@type": "PostalAddress",
			addressRegion: "RO",
			addressCountry: "BR",
		},
		knowsLanguage: ["pt-BR", "en"],
		knowsAbout: skills.flatMap((group) => group.items),
		sameAs: [profile.github, profile.linkedin],
	};
}

export function profilePageSchema(locale: Locale, title: string, description: string) {
	const path = locale === "en" ? "/" : "/pt-BR";
	return {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		"@id": `${SITE_URL}${path === "/" ? "" : path}/#profile-${locale}`,
		url: `${SITE_URL}${path}`,
		name: title,
		description,
		inLanguage: locale,
		dateModified: lastModified,
		isPartOf: { "@id": `${SITE_URL}/#website` },
		mainEntity: { "@id": `${SITE_URL}/#caio-henrique` },
	};
}
