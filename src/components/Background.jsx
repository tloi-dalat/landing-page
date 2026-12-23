import FallingPetals from "./FallingPetals.jsx";

export default function Background({ tabHidden }) {
    return (
        <>
            <FallingPetals tabHidden={tabHidden} />
            <div className={tabHidden ? "bg-ambient-layer is-tab-hidden" : "bg-ambient-layer"} aria-hidden="true">
                <div className="ambient-orb ambient-orb-1"></div>
                <div className="ambient-orb ambient-orb-2"></div>
                <div className="ambient-orb ambient-orb-3"></div>
                <div className="decor-dot-grid decor-dot-grid-1"></div>
                <div className="decor-dot-grid decor-dot-grid-2"></div>
            </div>
        </>
    );
}
