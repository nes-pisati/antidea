import React, { useEffect, useState, useRef, useMemo } from "react";
import Hero from "./hero/hero";
import StickyMenu from "./sticky-menu/sticky-menu";
import Container from "../reusable/container/container";
import TextComponent from "../reusable/text-component/text-component";
import Gradient from "../reusable/gradient/gradient-component";
import Projects from "./projects/projects";
import ProjectsFilter from "./projects/projects-filter";
import useProgetti from "../../hooks/use-progetti";
import { getTipologia } from "../../api/project-types";
import Footer from "../reusable/footer/footer-component";
import ArticleCard from "../reusable/article-card/article-card.component";
import ArticleList from "../reusable/article-list/article-list-component";
import { useLocation } from "react-router-dom";
import Styles from "./homepage-component.module.css";

export default function HomepageComponent() {

    const [isFooterVisible, setIsFooterVisible] = useState(false);

    useEffect(() => {
        const footer = document.querySelector("#footer");
        const observer = new IntersectionObserver(([entry]) => {
            setIsFooterVisible(entry.isIntersecting)
        });

        if (footer) observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    const { projects, availableTypes } = useProgetti();
    const [tipologia, setTipologia] = useState("personale");

    useEffect(() => {
        if (availableTypes.length && !availableTypes.includes(tipologia)) {
            setTipologia(availableTypes[0]);
        }
    }, [availableTypes, tipologia]);

    const filteredProjects = useMemo(
        () => projects.filter(p => getTipologia(p) === tipologia),
        [projects, tipologia]
    );

    const progettiRef = useRef(null);
    const blogRef = useRef(null);

    const location = useLocation();

    useEffect(() => {
        if (location.state?.scrollTo) {
            const section = location.state.scrollTo;
            const refMap = {
                "progetti": progettiRef,
                "blog": blogRef,
            };

            const targetRef = refMap[section];
            if (targetRef?.current) {
                setTimeout(() => {
                    targetRef.current.scrollIntoView({ behavior: "smooth" });
                }, 100);
            }
        }
    }, [location]);

    return (
        <>
            <StickyMenu />
            <Hero />
            <Container title={"Ant°dea"}>
                <TextComponent text={`Un’idea prima dell’idea. Lampo. Intuizione. O un’idea contro l’idea. Contro l’idea consueta, contro il luogo comune. O, ancora, davanti alla dea, senza incertezza di fronte a ogni liturgia, a ogni devozione o convenienza. ANT°DEA racconterà storie (immagini e parole) prima, contro e davanti.
                Le storie di tutti, a volte nascoste. Sempre.`}
                    dimension={"big"} columns={2} />
            </Container>
            <Container
                ref={progettiRef}
                title={"Progetti"}
                className={Styles.projectsSection}
                headerRight={
                    <ProjectsFilter
                        value={tipologia}
                        onChange={setTipologia}
                        availableTypes={availableTypes}
                    />
                }
            >
                <Projects projects={filteredProjects} />
            </Container>
            <Container ref={blogRef} id="blog" title={"Blog"} deletePaddingX={true}>
                <ArticleList />
            </Container>
            <Container>
                <Footer />
            </Container>
            <Gradient hide={isFooterVisible} />
        </>
    )
}