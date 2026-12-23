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
    const [lang, setLang] = useState(getInitialLanguage);

    const t = useCallback(
        (key) => messages[lang]?.[key] ?? messages.en?.[key] ?? messages.vi?.[key] ?? key,
        [lang],
    );

    const { pageTitle, pageDescription } = translations[lang];

    useLayoutEffect(() => {
        document.documentElement.lang = lang;

        try {
            localStorage.setItem("tloi_lang", lang);
        } catch {}
    }, [lang]);

    const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

    return (
        <LanguageContext.Provider value={value}>
            <title>{pageTitle}</title>
            <meta name="description" content={pageDescription} />
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
