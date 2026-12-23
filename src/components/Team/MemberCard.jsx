import { useEffect, useRef, useState } from "react";
import { getLocalizedText, useLanguage } from "../../i18n.jsx";
import MemberAvatar from "./MemberAvatar.jsx";

function shouldRevealImmediately() {
    return (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

export default function MemberCard({ member, teamKey }) {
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
