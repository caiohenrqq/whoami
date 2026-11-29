import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

const NAV_OFFSET = 88;

export default function SmoothScroll() {
	useEffect(() => {
		if (typeof window === "undefined") return;
		// Respect the OS setting: no scroll hijacking for people who asked for less motion.
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		gsap.registerPlugin(ScrollTrigger);

		const lenis = new Lenis({
			duration: 1.2,
			smoothWheel: true,
			syncTouch: false,
		});

		const raf = (time: number) => lenis.raf(time * 1000);
		gsap.ticker.add(raf);
		gsap.ticker.lagSmoothing(0);
		lenis.on("scroll", ScrollTrigger.update);

		const scrollToElement = (element: Element) =>
			lenis.scrollTo(element as HTMLElement, {
				offset: -NAV_OFFSET,
				duration: 1,
				easing: (t: number) => 1 - (1 - t) ** 3,
			});

		const handleAnchorClick = (event: MouseEvent) => {
			if (event.defaultPrevented || event.button !== 0) return;
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

			const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
				'a[href*="#"]',
			);
			if (!anchor) return;

			const url = new URL(anchor.href, window.location.href);
			if (url.origin !== window.location.origin) return;
			if (url.pathname.replace(/\/$/, "") !== window.location.pathname.replace(/\/$/, ""))
				return;
			if (!url.hash) return;

			const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
			if (!target) return;

			event.preventDefault();
			history.replaceState(null, "", url.hash);
			scrollToElement(target);
		};

		const scrollToHash = () => {
			if (!window.location.hash) return;
			const target = document.getElementById(
				decodeURIComponent(window.location.hash.slice(1)),
			);
			if (target) setTimeout(() => scrollToElement(target), 0);
		};

		document.addEventListener("click", handleAnchorClick);
		document.addEventListener("astro:page-load", scrollToHash);
		scrollToHash();

		requestAnimationFrame(() => ScrollTrigger.refresh());

		return () => {
			gsap.ticker.remove(raf);
			document.removeEventListener("click", handleAnchorClick);
			document.removeEventListener("astro:page-load", scrollToHash);
			lenis.destroy();
		};
	}, []);

	return null;
}
