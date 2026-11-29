import gsap from "gsap";

export function initMobileMenuAnimation() {
    const toggle = document.getElementById("menu-navbar-mobile-toggle");
    const menu = document.getElementById("mobile-navbar-menu");
    if (!toggle || !menu) return;

    const links = menu.querySelectorAll("a");
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.set(menu, { autoAlpha: 0, yPercent: -20 });

    const timeline = gsap
        .timeline({ paused: true })
        .to(menu, {
            autoAlpha: 1,
            yPercent: 0,
            duration: reduceMotion ? 0 : 0.3,
            ease: "power2.out",
        })
        .from(
            links,
            {
                autoAlpha: 0,
                y: 12,
                stagger: reduceMotion ? 0 : 0.06,
                duration: reduceMotion ? 0 : 0.3,
                ease: "power2.out",
            },
            "-=0.15",
        );

    const setOpen = (open) => {
        toggle.setAttribute("data-open", String(open));
        toggle.setAttribute("aria-expanded", String(open));

        if (open) {
            menu.classList.remove("hidden");
            timeline.eventCallback("onReverseComplete", null);
            timeline.play();
        } else {
            timeline.eventCallback("onReverseComplete", () => {
                menu.classList.add("hidden");
            });
            timeline.reverse();
        }
    };

    toggle.addEventListener("click", () => {
        setOpen(toggle.getAttribute("data-open") !== "true");
    });

    // Close the menu after picking a destination or pressing Escape.
    for (const link of links) {
        link.addEventListener("click", () => setOpen(false));
    }
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && toggle.getAttribute("data-open") === "true") {
            setOpen(false);
        }
    });
}
