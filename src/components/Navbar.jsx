import { useEffect, useRef } from "react";
import { useLiquidGlass } from "@tahoangphuc111/liquid-glass/react";
import { useLanguage } from "../i18n.jsx";

const navbarGlassOptions = {
    theme: "light",
    pill: true,
    surface: "convex_squircle",
    thickness: 120,
    bezel: 30,
    ior: 2.3,
    scaleRatio: 2.65,
    maxScaleMultiplier: 5.5,
    blur: 4,
    highlight: 0.46,
    tintColor: "#ffffff",
    tintOpacity: 0.22,
    chromaticAberration: false,
    coalesce: false,
};

export default function Navbar() {
    const { t } = useLanguage();
    const navRef = useRef(null);

    useLiquidGlass(navRef, navbarGlassOptions);

    useEffect(() => {
        const nav = navRef.current;
        if (!nav) return;

        const controller = new AbortController();
        const listenerOptions = { passive: true, signal: controller.signal };
        let scrollFrame = null;
        let glareFrame = null;
        let bounds = null;
        let lastPointer = null;
        let isScrolled = false;

        function updateScrolledState() {
            const nextScrolled = window.scrollY > 20;
            if (nextScrolled !== isScrolled) {
                isScrolled = nextScrolled;
                nav.classList.toggle("navbar-scrolled", isScrolled);
            }
            scrollFrame = null;
        }

        function onWindowScroll() {
            bounds = null;
            if (scrollFrame === null) {
                scrollFrame = requestAnimationFrame(updateScrolledState);
            }
        }

        window.addEventListener("scroll", onWindowScroll, listenerOptions);
        updateScrolledState();

        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            function setGlarePosition(pointerEvent) {
                bounds ??= nav.getBoundingClientRect();
                nav.style.setProperty("--nav-mouse-x", `${pointerEvent.clientX - bounds.left}px`);
                nav.style.setProperty("--nav-mouse-y", `${pointerEvent.clientY - bounds.top}px`);
            }

            function updateGlare() {
                if (lastPointer) {
                    setGlarePosition(lastPointer);
                }
                glareFrame = null;
            }

            function resetNavbarRect() {
                bounds = null;
            }

            function onMouseEnter(event) {
                bounds = nav.getBoundingClientRect();
                setGlarePosition(event);
                nav.style.setProperty("--nav-glare-opacity", "1");
            }

            function onMouseMove(event) {
                lastPointer = event;
                if (glareFrame === null) {
                    glareFrame = requestAnimationFrame(updateGlare);
                }
            }

            function onMouseLeave() {
                if (glareFrame !== null) {
                    cancelAnimationFrame(glareFrame);
                    glareFrame = null;
                }
                bounds = null;
                nav.style.setProperty("--nav-glare-opacity", "0");
            }

            window.addEventListener("resize", resetNavbarRect, listenerOptions);
            nav.addEventListener("mouseenter", onMouseEnter, listenerOptions);
            nav.addEventListener("mousemove", onMouseMove, listenerOptions);
            nav.addEventListener("mouseleave", onMouseLeave, listenerOptions);
        }

        return () => {
            controller.abort();
            if (scrollFrame !== null) cancelAnimationFrame(scrollFrame);
            if (glareFrame !== null) cancelAnimationFrame(glareFrame);
        };
    }, []);

    return (
        <nav ref={navRef} className="navbar" aria-label={t("nav.mainAria")}>
            <div className="nav-inner">
                <a href="#home" className="logo" aria-label={t("nav.logoAria")}>
                    <img
                        className="logo-img"
                        src="img/tloi.png"
                        alt="TLOI Logo"
                        width="176"
                        height="44"
                        fetchPriority="high"
                        decoding="async"
                    />
                </a>

                <ul className="nav-links">
                    <li>
                        <a href="https://oj.tloi.vn" target="_blank" rel="noopener noreferrer">
                            <span className="nav-link-full">{t("nav.onlineJudge")}</span>
                            <span className="nav-link-short">OJ</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://fb.com/tloi.dl" target="_blank" rel="noopener noreferrer">
                            {t("nav.facebook")}
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
