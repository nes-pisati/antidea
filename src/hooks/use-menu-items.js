import { useLocation, useNavigate } from "react-router-dom";
import useProgetti from "./use-progetti";
import { PROJECT_TYPES } from "../api/project-types";

export default function useMenuItems() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { availableTypes } = useProgetti();

    const projectTypes = PROJECT_TYPES.filter(t => availableTypes.includes(t.value));

    return [
        { key: "chi-siamo", label: "Chi siamo", path: "/chi-siamo" },
        ...projectTypes.map(type => ({
            key: type.value,
            label: type.menuLabel,
            path: `/progetti/${type.slug}`,
        })),
        { key: "blog", label: "Blog", state: { scrollTo: "blog" } },
    ].map(item => ({
        ...item,
        active: Boolean(item.path) && pathname === item.path,
        onSelect: () => item.path
            ? navigate(item.path)
            : navigate("/", { state: item.state }),
    }));
}
