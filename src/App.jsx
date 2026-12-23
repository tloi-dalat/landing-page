import { useEffect, useState } from "react";
import Background from "./components/Background.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Team from "./components/Team.jsx";
import Footer from "./components/Footer.jsx";
import { useLanguage } from "./i18n.jsx";

function scrollToHashTarget() {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    let targetId = hash;
    try {
        targetId = decodeURIComponent(hash);
    } catch {}

    document.getElementById(targetId)?.scrollIntoView({ behavior: "instant" });
}

export default function App() {
    const { t } = useLanguage();
    const [tabHidden, setTabHidden] = useState(() => document.hidden);

    useEffect(() => {
        function syncTabVisibility() {
            setTabHidden(document.hidden);
        }

        document.addEventListener("visibilitychange", syncTabVisibility);
        syncTabVisibility();
        const hashFrame = requestAnimationFrame(scrollToHashTarget);

        return () => {
            document.removeEventListener("visibilitychange", syncTabVisibility);
            cancelAnimationFrame(hashFrame);
        };
    }, []);

    return (
        <>
            <a href="#main-content" className="skip-link">{t("nav.skipLink")}</a>
            <Background tabHidden={tabHidden} />
            <Navbar />
            <main id="main-content" tabIndex={-1}>
                <Hero tabHidden={tabHidden} />
                <Team />
            </main>
            <Footer />
        </>
    );
}
