export default function TeamHills() {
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
