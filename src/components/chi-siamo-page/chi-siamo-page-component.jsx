import React, { useEffect, useState } from "react";
import Styles from "./chi-siamo-page-component.module.css";
import TopbarMenu from "../reusable/topbar-menu/topbar-menu.component";
import Container from "../reusable/container/container";
import TextComponent from "../reusable/text-component/text-component";
import ChiSiamo from "../reusable/chi-siamo/chi-siamo-component";
import Footer from "../reusable/footer/footer-component";
import Gradient from "../reusable/gradient/gradient-component";
// TODO: sostituire con la fotografia definitiva
import image from "../../assets/foto-home.png";

const LOREM_BIG = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.`;

const LOREM_SMALL = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.<br/><br/>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;

const TEAM = [
    { name: "Chiara Venegoni", jobtitle: "Fotografa e Videomaker" },
    { name: "Matteo Sandrini", jobtitle: "Videomaker e Editor" },
    { name: "Paolo Guarneri", jobtitle: "Fotografo e Videomaker" },
];

const SOCIAL = [
    { label: "Instagram", url: "https://www.instagram.com/antidea_film/" },
    { label: "YouTube", url: "https://www.youtube.com/@antidea_film" },
];

export default function ChiSiamoPageComponent() {
    const [isFooterVisible, setIsFooterVisible] = useState(false);

    useEffect(() => {
        const footer = document.querySelector("#footer");
        const observer = new IntersectionObserver(([entry]) => {
            setIsFooterVisible(entry.isIntersecting)
        });
        if (footer) observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div className={Styles.mainContainer} style={{ backgroundImage: `url(${image})` }}>
                <div className={Styles.container}>
                    <TopbarMenu />
                </div>
            </div>
            <Container>
                <TextComponent text={LOREM_BIG} dimension={"big"} />
                <div className={Styles.textWrapper}>
                    <TextComponent text={LOREM_SMALL} dimension={"small"} />
                </div>
            </Container>
            <div className={Styles.teamRow}>
                <div className={Styles.teamColumn}>
                    <Container title={"Il team"}>
                        <div className={Styles.team}>
                            {TEAM.map(member => (
                                <ChiSiamo key={member.name} name={member.name} jobtitle={member.jobtitle} />
                            ))}
                        </div>
                    </Container>
                </div>
                <div className={Styles.socialColumn}>
                    <Container title="Social">
                        <div className={Styles.social}>
                            {SOCIAL.map(social => (
                                <a key={social.label} className={Styles.socialLink} href={social.url} target="_blank" rel="noopener noreferrer">
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </Container>
                </div>
            </div>
            <Container>
                <Footer />
            </Container>
            <Gradient hide={isFooterVisible} />
        </>
    )
}
