import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

export default function RevealOnScroll() {
	useEffect(() => {
		if (typeof window === "undefined") return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		gsap.registerPlugin(ScrollTrigger);

		const targets = gsap.utils.toArray<HTMLElement>(".reveal");
		if (!targets.length) return;

		gsap.set(targets, { opacity: 0, y: 24 });

		const triggers = ScrollTrigger.batch(targets, {
			// Reveal as soon as a section is comfortably on screen. The old 60% start left
			// short sections near the bottom of the page invisible on tall screens.
			start: "top 88%",
			once: true,
			onEnter: (elements) =>
				gsap.to(elements, {
					opacity: 1,
					y: 0,
					duration: 0.6,
					ease: "power2.out",
					stagger: 0.08,
					overwrite: "auto",
				}),
		});

		// Anything already above the fold (or jumped past via a #hash) shows immediately.
		ScrollTrigger.refresh();
		for (const el of targets) {
			if (el.getBoundingClientRect().top < window.innerHeight) {
				gsap.to(el, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
			}
		}

		return () => {
			for (const trigger of triggers) trigger.kill();
		};
	}, []);

	return null;
}
