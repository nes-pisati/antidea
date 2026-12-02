import React from "react";
import Styles from "./projects.module.css"
import { PROJECT_TYPES } from "../../../api/project-types";


export default function ProjectsFilter({ value, onChange, availableTypes }) {
    const options = PROJECT_TYPES.filter(o => availableTypes.includes(o.value));
    if (options.length < 2) return null;

    return (
        <div className={Styles.filter} role="group" aria-label="Filtra progetti">
            {options.map((option, i) => (
                <React.Fragment key={option.value}>
                    {i > 0 && <span className={Styles.filterSeparator} aria-hidden="true">/</span>}
                    <button
                        type="button"
                        className={`${Styles.filterButton} ${value === option.value ? Styles.filterActive : ""}`}
                        onClick={() => onChange(option.value)}
                        aria-pressed={value === option.value}
                    >
                        {option.label}
                    </button>
                </React.Fragment>
            ))}
        </div>
    )
}
