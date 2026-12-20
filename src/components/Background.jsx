import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const MOBILE_QUERY = "(max-width: 768px)";

function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}

function isLowEndDevice() {
    return (
        document.documentElement.classList.contains("low-end-device") ||
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4)
    );
}

function createPetal({ mobile, midFall = false, alt = false, delay }) {
    const size = mobile ? randomBetween(18, 28) : randomBetween(22, 34);
    const fallDuration = randomBetween(7.5, 13.5);
    const sway = (mobile ? randomBetween(16, 34) : randomBetween(28, 62)).toFixed(1);
    const startAngle = randomBetween(0, 360);
    const startDelay = delay ?? (midFall ? -randomBetween(0, fallDuration * 0.9) : randomBetween(0.1, 1.8));

    return {
        alt,
        style: {
            "--x": `${randomBetween(1, 95).toFixed(1)}vw`,
            "--scale": (size / 32).toFixed(2),
            "--fall": `${fallDuration.toFixed(2)}s`,
            "--delay": `${startDelay.toFixed(2)}s`,
            "--sway": `${sway}px`,
            "--sway-neg": `-${sway}px`,
            "--sway-duration": `${randomBetween(2.8, 4.8).toFixed(2)}s`,
            "--spin": `${randomBetween(3.6, 6.8).toFixed(2)}s`,
            "--opacity": randomBetween(0.58, 0.92).toFixed(2),
            "--rot0": `${startAngle.toFixed(0)}deg`,
            "--rot1": `${(startAngle + 360).toFixed(0)}deg`,
        },
    };
}

export default function Background() {
    const [petals, setPetals] = useState([]);
    const [pausedForBattery, setPausedForBattery] = useState(false);
    const mobileQueryRef = useRef(null);

    useEffect(() => {
        let active = true;
        let battery = null;
        let wasLowBattery = false;
        const mobileQuery = window.matchMedia(MOBILE_QUERY);
        const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        mobileQueryRef.current = mobileQuery;

        function syncPetals() {
            if (reducedMotionQuery.matches) {
                setPetals([]);
                return;
            }
            const mobile = mobileQuery.matches;
            const lowEnd = isLowEndDevice();
            const count = mobile ? (lowEnd ? 4 : 5) : (lowEnd ? 6 : 8);
            setPetals(Array.from({ length: count }, () => createPetal({ mobile, midFall: true })));
        }

        function updateBatteryState() {
            const isLow = !battery.charging && battery.level <= 0.2;
            setPausedForBattery(isLow);
            if (wasLowBattery && !isLow) {
                const mobile = mobileQuery.matches;
                setPetals((prev) =>
                    prev.map((petal, index) =>
                        createPetal({ mobile, alt: !petal.alt, delay: index * 0.45 }),
                    ),
                );
            }
            wasLowBattery = isLow;
        }

        syncPetals();
        mobileQuery.addEventListener("change", syncPetals);
        reducedMotionQuery.addEventListener("change", syncPetals);

        if (typeof navigator.getBattery === "function") {
            navigator.getBattery().then((manager) => {
                if (!active) return;
                battery = manager;
                updateBatteryState();
                battery.addEventListener("levelchange", updateBatteryState);
                battery.addEventListener("chargingchange", updateBatteryState);
            }, () => {});
        }

        return () => {
            active = false;
            mobileQuery.removeEventListener("change", syncPetals);
            reducedMotionQuery.removeEventListener("change", syncPetals);
            battery?.removeEventListener("levelchange", updateBatteryState);
            battery?.removeEventListener("chargingchange", updateBatteryState);
        };
    }, []);

    function respawnPetal(index, event) {
        if (event.animationName !== "petal-fall-0" && event.animationName !== "petal-fall-1") return;
        const mobile = mobileQueryRef.current?.matches ?? false;
        setPetals((prev) =>
            prev.map((petal, petalIndex) =>
                petalIndex === index ? createPetal({ mobile, alt: !petal.alt }) : petal,
            ),
        );
    }

    function fallbackPetalImage(event) {
        const image = event.currentTarget;
        if (image.src.endsWith(".webp")) {
            image.src = "img/blossom-petal.png";
        }
    }

    return (
        <>
            {createPortal(
                <div className="petal-container" aria-hidden="true" hidden={pausedForBattery}>
                    {petals.map((petal, index) => (
                        <div
                            key={index}
                            className={`petal${petal.alt ? " is-alt" : ""}`}
                            style={petal.style}
                            onAnimationEnd={(event) => respawnPetal(index, event)}
                        >
                            <img
                                className="petal-img"
                                src="img/blossom-petal.webp"
                                width="96"
                                height="96"
                                decoding="async"
                                alt=""
                                draggable={false}
                                onError={fallbackPetalImage}
                            />
                        </div>
                    ))}
                </div>,
                document.body,
            )}
            <div className="bg-ambient-layer" aria-hidden="true">
                <div className="ambient-orb ambient-orb-1"></div>
                <div className="ambient-orb ambient-orb-2"></div>
                <div className="ambient-orb ambient-orb-3"></div>
                <div className="decor-dot-grid decor-dot-grid-1"></div>
                <div className="decor-dot-grid decor-dot-grid-2"></div>
            </div>
        </>
    );
}
