import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import Styles from "./projects-page-component.module.css";
import TopbarMenu from "../reusable/topbar-menu/topbar-menu.component";
import Container from "../reusable/container/container";
import ProjectGridCard from "../reusable/project-grid-card/project-grid-card";
import Footer from "../reusable/footer/footer-component";
import Gradient from "../reusable/gradient/gradient-component";
import Spinner from "../reusable/spinner/spinner";
import useProgetti from "../../hooks/use-progetti";
import { getTipologia, getTypeBySlug } from "../../api/project-types";

export default function ProjectsPageComponent() {
    const { tipologia } = useParams();
    const type = getTypeBySlug(tipologia);
    const { projects, loading } = useProgetti();
    const [isFooterVisible, setIsFooterVisible] = useState(false);

    useEffect(() => {
        const footer = document.querySelector("#footer");
        const observer = new IntersectionObserver(([entry]) => {
            setIsFooterVisible(entry.isIntersecting)
        });
        if (footer) observer.observe(footer);
        return () => observer.disconnect();
    }, [loading]);

    const filteredProjects = useMemo(
        () => type ? projects.filter(p => getTipologia(p) === type.value) : [],
        [projects, type]
    );

    if (!type) return <Navigate to="/" replace />;

    return (
        <div className={Styles.page}>
            <div className={Styles.topbar}>
                <TopbarMenu />
            </div>
            <div className={Styles.content}>
                {loading ? (
                    <Spinner />
                ) : filteredProjects.length ? (
                    <div className={Styles.grid}>
                        {filteredProjects.map(project => (
                            <ProjectGridCard
                                key={project.slug}
                                title={project.title}
                                location={project.location}
                                image={project.bgImage}
                                slug={project.slug}
                            />
                        ))}
                    </div>
                ) : (
                    <p className={Styles.empty}>Nessun progetto disponibile.</p>
                )}
            </div>
            <Container>
                <Footer />
            </Container>
            <Gradient hide={isFooterVisible} />
        </div>
    );
}
