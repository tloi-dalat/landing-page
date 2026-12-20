import { useRef } from "react";
import { useGlassSwitch } from "@tahoangphuc111/liquid-glass/react";
import { useLanguage } from "../i18n.jsx";

const trackOptions = {
    engine: "css",
    tintColor: "#14090e",
    tintOpacity: 0.74,
    highlight: 0.18,
    chromaticAberration: false,
};

const gliderOptions = {
    surface: "convex_squircle",
    ior: 1.65,
    bezel: 11,
    thickness: 36,
    scaleRatio: 2.25,
    maxScaleMultiplier: 3.4,
    tintColor: "#ffdce4",
    tintOpacity: 0.08,
    highlight: 0.42,
    chromaticAberration: false,
    sceneElement: null,
    sceneCanvas: null,
};

export default function LanguageSwitcher() {
    const { lang, setLang, t } = useLanguage();
    const switchRef = useRef(null);

    useGlassSwitch(switchRef, {
        value: lang,
        onChange: setLang,
        theme: "dark",
        chromaticAberration: false,
        trackOptions,
        gliderOptions,
    });

    return (
        <div ref={switchRef} className="lg-switch footer-lang-toggle" role="tablist" aria-label={t("nav.langSelectorAria")}>
            <button type="button" role="tab" className="lg-switch-item lang-toggle-btn" data-switch-value="vi" lang="vi">
                <span className="lang-btn-text">Tiếng Việt</span>
            </button>
            <button type="button" role="tab" className="lg-switch-item lang-toggle-btn" data-switch-value="en" lang="en">
                <span className="lang-btn-text">English</span>
            </button>
        </div>
    );
}
