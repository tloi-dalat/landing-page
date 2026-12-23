import { teams } from "../../data/team.json";
import { getLocalizedText, useLanguage } from "../i18n.jsx";
import MemberCard from "./Team/MemberCard.jsx";
import TeamHills from "./Team/TeamHills.jsx";

export default function Team() {
    const { lang, t } = useLanguage();

    return (
        <section id="team">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">{t("team.sectionTag")}</span>
                    <h2 className="section-title">{t("team.sectionTitle")}</h2>
                </div>
                <div id="team-sections">
                    {teams.map((team) => {
                        const subtitle = getLocalizedText(team.subtitle, lang);
                        return (
                            <div key={team.key} className="team-section" id={`team-${team.key}`}>
                                <div className="team-section-header">
                                    <h3 className="team-section-title">{getLocalizedText(team.title, lang)}</h3>
                                    {subtitle && <p className="team-section-subtitle">{subtitle}</p>}
                                </div>
                                <div className="team-grid">
                                    {team.members?.map((member, index) => (
                                        <MemberCard
                                            key={getLocalizedText(member.name, "en") || index}
                                            member={member}
                                            teamKey={team.key}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <TeamHills />
        </section>
    );
}
