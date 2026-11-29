export const PROJECT_TYPES = [
    { value: "personale", slug: "autonomi", label: "Autonomi", menuLabel: "Progetti Autonomi", title: "Progetti autonomi" },
    { value: "assegnato", slug: "assegnati", label: "Assegnati", menuLabel: "Assegnati", title: "Progetti assegnati" },
];

export const getTipologia = (project) => project.tipologia_progetto || "personale";

export const getTypeBySlug = (slug) => PROJECT_TYPES.find(t => t.slug === slug);
