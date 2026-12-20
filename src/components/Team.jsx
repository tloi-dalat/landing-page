import { useEffect, useRef, useState } from "react";
import { getLocalizedText, useLanguage } from "../i18n.jsx";

function getMemberInitial(name) {
    const lastWord = name.replace(/\s*\([^)]*\)/g, "").trim().split(/\s+/).at(-1);
    return lastWord.charAt(0).toUpperCase() || "?";
}

function shouldRevealImmediately() {
    return (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

function MemberAvatar({ src, name }) {
    const [retry, setRetry] = useState({ count: 0, timestamp: null });
    const [failed, setFailed] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    useEffect(() => {
        if (!failed || !src) return;

        function reloadAvatarOnOnline() {
            setRetry({ count: 0, timestamp: Date.now() });
            setFailed(false);
        }

        window.addEventListener("online", reloadAvatarOnOnline);
        return () => window.removeEventListener("online", reloadAvatarOnOnline);
    }, [failed, src]);

    function retryAvatarLoad() {
        clearTimeout(timerRef.current);
        if (retry.count >= 2) {
            setFailed(true);
            return;
        }
        const nextCount = retry.count + 1;
        timerRef.current = setTimeout(() => {
            setRetry({ count: nextCount, timestamp: Date.now() });
        }, nextCount * 350);
    }

    const imageSrc = retry.timestamp === null
        ? src
        : `${src}${src.includes("?") ? "&" : "?"}_r=${retry.timestamp}`;

    return (
        <div className="team-avatar">
            {src && !failed ? (
                <img
                    src={imageSrc}
                    alt={name}
                    className="team-avatar-img"
                    width="160"
                    height="160"
                    loading="lazy"
                    decoding="async"
                    onError={retryAvatarLoad}
                />
            ) : (
                <span className="team-avatar-letter" aria-hidden="true">{getMemberInitial(name)}</span>
            )}
        </div>
    );
}

function MemberCard({ member, teamKey }) {
    const { lang } = useLanguage();
    const cardRef = useRef(null);
    const [revealed, setRevealed] = useState(shouldRevealImmediately);
    const name = getLocalizedText(member.name, lang);
    const role = getLocalizedText(member.role, lang);

    useEffect(() => {
        if (revealed) return;
        const card = cardRef.current;
        if (!card) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setRevealed(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.05, rootMargin: "150px 0px" },
        );
        observer.observe(card);
        return () => observer.disconnect();
    }, [revealed]);

    return (
        <div ref={cardRef} className={`team-member team-member-${teamKey}${revealed ? " is-revealed" : ""}`}>
            {revealed ? (
                <MemberAvatar src={member.avatar} name={name} />
            ) : (
                <div className="team-avatar" />
            )}
            <div className="team-info">
                <h4 className="team-name">{name}</h4>
                {role && <div className="team-role">{role}</div>}
            </div>
        </div>
    );
}

function TeamSkeleton() {
    return (
        <div className="team-skeleton" aria-hidden="true">
            <div className="skeleton-header">
                <div className="skeleton-line skeleton-title-line"></div>
                <div className="skeleton-line skeleton-subtitle-line"></div>
            </div>
            <div className="team-grid">
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
            </div>
        </div>
    );
}

function TeamHills() {
    return (
        <div className="team-bg-decoration" aria-hidden="true">
            <svg viewBox="0 0 1200 200" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="hillGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="var(--cream)" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hillGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="var(--coral)" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="var(--cream)" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hillGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="var(--yellow)" stopOpacity="0.09" />
                        <stop offset="100%" stopColor="var(--cream)" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d="M 0,90 C 300,30 550,110 800,50 C 1000,10 1120,70 1200,40 L 1200,200 L 0,200 Z" fill="url(#hillGrad1)" />
                <path d="M 0,120 C 220,75 520,135 780,85 C 980,45 1100,105 1200,75 L 1200,200 L 0,200 Z" fill="url(#hillGrad2)" opacity="0.85" />
                <path d="M 0,150 C 180,120 420,165 680,130 C 920,95 1080,140 1200,110 L 1200,200 L 0,200 Z" fill="url(#hillGrad3)" opacity="0.7" />
            </svg>
        </div>
    );
}

export default function Team() {
    const { lang, t } = useLanguage();
    const [teamState, setTeamState] = useState({ status: "loading", teams: [] });
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function loadTeams() {
            try {
                const response = await fetch("data/team.json", { signal: controller.signal });
                if (!response.ok) throw new Error(`Failed to load team.json (${response.status})`);
                const data = await response.json();
                if (!Array.isArray(data?.teams)) throw new Error("Invalid team data");
                if (!controller.signal.aborted) {
                    setTeamState({ status: "ready", teams: data.teams });
                }
            } catch (error) {
                if (controller.signal.aborted) return;
                console.error("Error loading team data:", error);
                setTeamState({ status: "error", teams: [] });
            }
        }

        loadTeams();
        return () => controller.abort();
    }, [reloadCount]);

    function retryTeamLoad() {
        setTeamState({ status: "loading", teams: [] });
        setReloadCount((count) => count + 1);
    }

    return (
        <section id="team">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">{t("team.sectionTag")}</span>
                    <h2 className="section-title">{t("team.sectionTitle")}</h2>
                </div>
                <div id="team-sections" aria-live="polite" aria-busy={teamState.status === "loading"}>
                    {teamState.status === "loading" && <TeamSkeleton />}
                    {teamState.status === "error" && (
                        <div className="team-error-state">
                            <p className="team-error-msg">{t("team.errorMsg")}</p>
                            <button type="button" className="btn-retry" onClick={retryTeamLoad}>
                                {t("team.retryBtn")}
                            </button>
                        </div>
                    )}
                    {teamState.teams.map((team) => {
                        const subtitle = getLocalizedText(team.subtitle, lang);
                        return (
                            <div key={team.key} className="team-section" id={`team-${team.key}`}>
                                <div className="team-section-header">
                                    <h3 className="team-section-title">{getLocalizedText(team.title, lang)}</h3>
                                    {subtitle && <p className="team-section-subtitle">{subtitle}</p>}
                                </div>
                                <div className="team-grid">
                                    {team.members?.map((member, index) => (
                                        <MemberCard
                                            key={getLocalizedText(member.name, "en") || index}
                                            member={member}
                                            teamKey={team.key}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <TeamHills />
        </section>
    );
}
