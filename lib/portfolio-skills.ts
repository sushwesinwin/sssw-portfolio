export const skillGroups = [
  { name: "Frontend", subtitle: "Interfaces with intention", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { name: "Backend", subtitle: "The systems behind the screen", tools: ["Node.js", "NestJS", "Express", "Hono"] },
  { name: "Data", subtitle: "Structure, queries, and persistence", tools: ["PostgreSQL", "MongoDB", "Prisma"] },
  { name: "Tooling", subtitle: "From collaboration to production", tools: ["Docker", "Figma", "Jira", "ClickUp", "Sentry", "PostHog"] },
];

export function technologyIconPath(name: string) {
  return `/tech-icons/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.svg`;
}

export function skillIconPositions(count: number): [number, number, number][] {
  const columns = count === 4 ? 2 : 3;
  const rows = Math.ceil(count / columns);
  return Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / columns);
    const rowCount = Math.min(columns, count - row * columns);
    return [(index % columns - (rowCount - 1) / 2) * 1.45, ((rows - 1) / 2 - row) * 1.6, 0];
  });
}
