import { useEffect } from "react";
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

    useEffect(() => {
        const documentElement = document.documentElement;

        function syncTabVisibility() {
            documentElement.classList.toggle("is-tab-hidden", document.hidden);
        }

        document.addEventListener("visibilitychange", syncTabVisibility);
        syncTabVisibility();
        const hashFrame = requestAnimationFrame(scrollToHashTarget);

        return () => {
            document.removeEventListener("visibilitychange", syncTabVisibility);
            cancelAnimationFrame(hashFrame);
            documentElement.classList.remove("is-tab-hidden");
        };
    }, []);

    return (
        <>
            <a href="#main-content" className="skip-link">{t("nav.skipLink")}</a>
            <Background />
            <Navbar />
            <main id="main-content" tabIndex={-1}>
                <Hero />
                <Team />
            </main>
            <Footer />
        </>
    );
}
