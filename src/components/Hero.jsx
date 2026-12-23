import { useEffect, useRef, useState } from "react";
import { useLiquidGlass } from "@tahoangphuc111/liquid-glass/react";
import { useLanguage } from "../i18n.jsx";
import HeroIllustration from "./Hero/HeroIllustration.jsx";

const badgeGlassOptions = {
    theme: "light",
    surface: "convex_squircle",
    cornerStyle: "squircle",
    thickness: 52,
    bezel: 12,
    ior: 1.9,
    scaleRatio: 2.0,
    maxScaleMultiplier: 3.6,
    blur: 1.0,
    saturation: 1.75,
    highlight: 0.68,
    chromaticAberration: false,
    coalesce: false,
    tintColor: "#ffffff",
    tintOpacity: 0.12,
    alwaysOn: true,
};

export default function Hero({ tabHidden }) {
    const { t } = useLanguage();
    const [offscreen, setOffscreen] = useState(false);
    const visualRef = useRef(null);
    const badgeRef = useRef(null);

    useLiquidGlass(badgeRef, badgeGlassOptions);

    useEffect(() => {
        const visual = visualRef.current;
        if (!visual || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                setOffscreen(!entries.at(-1).isIntersecting);
            },
            { rootMargin: "150px 0px" },
        );
        observer.observe(visual);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="hero-section" id="home">
            <div className="container hero-inner">
                <div className="hero-content">
                    <h1 className="hero-title">{t("hero.title")}</h1>
                    <p>{t("hero.desc")}</p>
                    <div className="cta-buttons">
                        <a href="https://oj.tloi.vn" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            {t("hero.onlineJudgeBtn")}
                        </a>
                        <a href="https://fb.com/tloi.dl" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                            {t("hero.facebookBtn")}
                        </a>
                    </div>
                </div>
                <div ref={visualRef} className={`hero-visual-raw${offscreen ? " is-offscreen" : ""}${tabHidden ? " is-tab-hidden" : ""}`}>
                    <div className="hero-illustration-wrapper">
                        <HeroIllustration />
                        <div ref={badgeRef} className="badge-liquid-card">
                            <div className="badge-star-circle" aria-hidden="true">
                                <svg viewBox="0 0 28 28" className="badge-star-svg">
                                    <polygon points="14,6.5 16.3,11.2 21.5,11.9 17.7,15.6 18.6,20.8 14,18.4 9.4,20.8 10.3,15.6 6.5,11.9 11.7,11.2" fill="var(--yellow)" stroke="var(--coral)" strokeWidth="1.1" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <div className="badge-content">
                                <div className="badge-card-title">{t("mascot.organizer")}</div>
                                <div className="badge-location-pill">{t("mascot.location")}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
