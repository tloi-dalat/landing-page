import { useEffect, useState } from "react";

export function useNavbarGlare(navRef) {
    const [glarePosition, setGlarePosition] = useState(null);
    const [glareVisible, setGlareVisible] = useState(false);

    useEffect(() => {
        const nav = navRef.current;
        if (!nav || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        const controller = new AbortController();
        const listenerOptions = { passive: true, signal: controller.signal };
        let glareFrame = null;
        let bounds = null;
        let lastPointer = null;

        function updateGlarePosition(pointerEvent) {
            bounds ??= nav.getBoundingClientRect();
            setGlarePosition({
                x: pointerEvent.clientX - bounds.left,
                y: pointerEvent.clientY - bounds.top,
            });
        }

        function updateGlare() {
            if (lastPointer) {
                updateGlarePosition(lastPointer);
            }
            glareFrame = null;
        }

        function resetNavbarRect() {
            bounds = null;
        }

        function onMouseEnter(event) {
            bounds = nav.getBoundingClientRect();
            updateGlarePosition(event);
            setGlareVisible(true);
        }

        function onMouseMove(event) {
            lastPointer = event;
            if (glareFrame === null) {
                glareFrame = requestAnimationFrame(updateGlare);
            }
        }

        function onMouseLeave() {
            if (glareFrame !== null) {
                cancelAnimationFrame(glareFrame);
                glareFrame = null;
            }
            bounds = null;
            setGlareVisible(false);
        }

        window.addEventListener("scroll", resetNavbarRect, listenerOptions);
        window.addEventListener("resize", resetNavbarRect, listenerOptions);
        nav.addEventListener("mouseenter", onMouseEnter, listenerOptions);
        nav.addEventListener("mousemove", onMouseMove, listenerOptions);
        nav.addEventListener("mouseleave", onMouseLeave, listenerOptions);

        return () => {
            controller.abort();
            if (glareFrame !== null) cancelAnimationFrame(glareFrame);
        };
    }, [navRef]);

    return {
        "--nav-mouse-x": glarePosition ? `${glarePosition.x}px` : undefined,
        "--nav-mouse-y": glarePosition ? `${glarePosition.y}px` : undefined,
        "--nav-glare-opacity": glareVisible ? 1 : 0,
    };
}
