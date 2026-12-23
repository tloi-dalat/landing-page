import { useEffect, useRef, useState } from "react";

function getMemberInitial(name) {
    const lastWord = name.replace(/\s*\([^)]*\)/g, "").trim().split(/\s+/).at(-1);
    return lastWord.charAt(0).toUpperCase() || "?";
}

export default function MemberAvatar({ src, name }) {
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
