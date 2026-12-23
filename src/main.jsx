import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LiquidGlassProvider } from "@tahoangphuc111/liquid-glass/react";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n.jsx";
import "@tahoangphuc111/liquid-glass/styles.css";
import "./styles.css";

const rootElement = document.getElementById("root");
const sceneRef = { current: rootElement };
const glassDefaults = {
    chromaticAberration: false,
    coalesce: false,
};

createRoot(rootElement).render(
    <StrictMode>
        <LanguageProvider>
            <LiquidGlassProvider sceneRef={sceneRef} defaults={glassDefaults}>
                <App />
            </LiquidGlassProvider>
        </LanguageProvider>
    </StrictMode>,
);
