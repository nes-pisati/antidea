import React from "react";
import { Link } from "react-router-dom";
import Styles from "./project-grid-card.module.css";

export default function ProjectGridCard({ title, location, image, slug }) {
    return (
        <Link to={`/project/${slug}`} className={Styles.card}>
            <img src={image} alt={title} className={Styles.image} loading="lazy" />
            <div className={Styles.overlay}>
                <h2 className={Styles.title}>{title}</h2>
                {location && <p className={Styles.location}>{location}</p>}
            </div>
        </Link>
    );
}
