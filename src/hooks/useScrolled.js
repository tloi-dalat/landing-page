import { useEffect, useState } from "react";

export function useScrolled(threshold = 20) {
    const [isScrolled, setIsScrolled] = useState(() => window.scrollY > threshold);

    useEffect(() => {
        let frame = null;

        function updateScrolledState() {
            frame = null;
            setIsScrolled(window.scrollY > threshold);
        }

        function onScroll() {
            if (frame === null) {
                frame = requestAnimationFrame(updateScrolledState);
            }
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        updateScrolledState();

        return () => {
            window.removeEventListener("scroll", onScroll);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, [threshold]);

    return isScrolled;
}
