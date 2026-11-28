import React, { useState, useEffect, useRef, useCallback } from "react";
import Styles from "./projects.module.css"
import ProjectCard from "../../reusable/project-card/project-card-component";
import { getProgetti } from "../../../api/wordpress";

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(false);
    const trackRef = useRef(null);

    useEffect(() => {
        getProgetti()
            .then(setProjects)
            .catch(err => console.error(err));
    }, []);

    const updateArrows = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        setCanPrev(track.scrollLeft > 1);
        setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
    }, []);

    useEffect(() => {
        updateArrows();
        window.addEventListener("resize", updateArrows);
        return () => window.removeEventListener("resize", updateArrows);
    }, [projects, updateArrows]);

    const scrollByCard = (direction) => {
        const track = trackRef.current;
        if (!track) return;
        const slide = track.firstElementChild;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const step = slide ? slide.getBoundingClientRect().width + gap : track.clientWidth;
        track.scrollBy({ left: direction * step, behavior: "smooth" });
    };

    return (
        <div className={Styles.slideshow}>
            <div
                ref={trackRef}
                className={Styles.track}
                onScroll={updateArrows}
            >
                {projects.map(project => (
                    <div key={project.slug} className={Styles.slide}>
                        <ProjectCard
                            title={project.title}
                            description={project.location}
                            background={project.bgImage}
                            slug={project.slug}
                        />
                    </div>
                ))}
            </div>

            <button
                type="button"
                className={`${Styles.arrow} ${Styles.prev}`}
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Progetto precedente"
            >
                ←
            </button>
            <button
                type="button"
                className={`${Styles.arrow} ${Styles.next}`}
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Progetto successivo"
            >
                →
            </button>
        </div>
    )
}
