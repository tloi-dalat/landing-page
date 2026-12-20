import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from "react";
import { translations } from "./translations.js";

const LanguageContext = createContext(null);

function flattenTranslations(source, prefix = "", result = {}) {
    for (const [key, value] of Object.entries(source)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (value && typeof value === "object") {
            flattenTranslations(value, fullKey, result);
        } else {
            result[fullKey] = value;
        }
    }
    return result;
}

const messages = {
    vi: flattenTranslations(translations.vi),
    en: flattenTranslations(translations.en),
};

function getInitialLanguage() {
    return document.documentElement.lang === "vi" ? "vi" : "en";
}

export function getLocalizedText(field, lang) {
    if (typeof field === "string") return field;
    if (!field) return "";
    return field[lang] || field.en || field.vi || Object.values(field)[0] || "";
}

export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(getInitialLanguage);

    const setLang = useCallback((nextLang) => {
        if (nextLang === "vi" || nextLang === "en") {
            setLangState(nextLang);
        }
    }, []);

    const t = useCallback(
        (key) => messages[lang]?.[key] ?? messages.en?.[key] ?? messages.vi?.[key] ?? key,
        [lang],
    );

    useLayoutEffect(() => {
        const { pageTitle, pageDescription } = translations[lang];
        document.documentElement.lang = lang;
        document.title = pageTitle;

        const metaTags = document.querySelectorAll(
            'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]',
        );
        for (const tag of metaTags) {
            tag.content = pageDescription;
        }

        try {
            localStorage.setItem("tloi_lang", lang);
        } catch {}
    }, [lang]);

    const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
