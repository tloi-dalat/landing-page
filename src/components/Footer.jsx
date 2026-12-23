import { useLanguage } from "../i18n.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

export default function Footer() {
    const { lang, setLang, t } = useLanguage();

    return (
        <footer id="contact">
            <div className="decor-dot-grid decor-dot-grid-footer" aria-hidden="true"></div>
            <div className="container footer-container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo-link" aria-label={t("nav.logoAria")}>
                            <img className="footer-logo-img" src="img/tloi.png" alt="TLOI Logo" width="192" height="48" loading="lazy" decoding="async" />
                        </a>
                        <p className="footer-desc">{t("footer.desc")}</p>
                    </div>

                    <div className="footer-col">
                        <h3 className="footer-col-title">{t("footer.navigation")}</h3>
                        <ul className="footer-col-links">
                            <li><a href="#home">{t("footer.home")}</a></li>
                            <li><a href="#team">{t("footer.team")}</a></li>
                            <li><a href="https://oj.tloi.vn" target="_blank" rel="noopener noreferrer">{t("footer.onlineJudge")}</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3 className="footer-col-title">{t("footer.connect")}</h3>
                        <ul className="footer-col-links">
                            <li><a href="https://fb.com/tloi.dl" target="_blank" rel="noopener noreferrer">{t("footer.facebook")}</a></li>
                            <li><a href="https://github.com/tloi-dalat" target="_blank" rel="noopener noreferrer">{t("footer.github")}</a></li>
                            <li><a href="mailto:tloi.dalat@gmail.com">{t("footer.email")}</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright">{t("footer.copyright")}</p>

                    <div className="footer-lang-wrapper">
                        <LanguageSwitcher value={lang} onChange={setLang} ariaLabel={t("nav.langSelectorAria")} />
                    </div>
                </div>
            </div>
        </footer>
    );
}
