import { useEffect, useMemo, useState } from "react";
import { getProgetti } from "../api/wordpress";
import { getTipologia } from "../api/project-types";

export default function useProgetti() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        getProgetti()
            .then(data => { if (active) setProjects(data); })
            .catch(err => console.error(err))
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);

    const availableTypes = useMemo(
        () => [...new Set(projects.map(getTipologia))],
        [projects]
    );

    return { projects, availableTypes, loading };
}
