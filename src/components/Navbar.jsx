import { useRef } from "react";
import { LiquidGlass } from "@tahoangphuc111/liquid-glass/react";
import { useScrolled } from "../hooks/useScrolled.js";
import { useNavbarGlare } from "../hooks/useNavbarGlare.js";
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
    const isScrolled = useScrolled();
    const glareStyle = useNavbarGlare(navRef);

    return (
        <LiquidGlass
            as="nav"
            {...navbarGlassOptions}
            ref={navRef}
            className={isScrolled ? "navbar navbar-scrolled" : "navbar"}
            style={glareStyle}
            aria-label={t("nav.mainAria")}
        >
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
        </LiquidGlass>
    );
}
