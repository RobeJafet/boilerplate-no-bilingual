

export const SECTIONS = [

] as const satisfies readonly SectionModule[];

export type SectionName = (typeof SECTIONS)[number]["name"];
type SectionDocument = SectionModule["usableIn"][number];

export function sectionsForDocument(doc: SectionDocument) {
  const sections: readonly SectionModule[] = SECTIONS;

  return sections.filter((s) => s.usableIn.includes(doc));
}

export function sectionQueriesForDocument(doc: SectionDocument) {
  return sectionsForDocument(doc)
    .map((s) => s.query)
    .join(",\n");
}