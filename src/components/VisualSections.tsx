import { Children, Fragment, Suspense, isValidElement, lazy, useContext, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Content, ContentScope } from "@/editor/content";
import { getVisualPage, isScheduled, type Presentation, type VisualSection } from "@/editor/visual-model";
import { useDesign } from "@/design/useDesign";
import { useDesignReview } from "@/design/preview-state";
import SectionDivider from "./SectionDivider";

const VisualBlock = lazy(() => import("./VisualBlock"));

export function presentationProps(presentation?: Presentation) {
  return {
    "data-tone": presentation?.tone,
    "data-spacing": presentation?.spacing,
    "data-align": presentation?.align,
    "data-size": presentation?.size,
    "data-columns": presentation?.columns,
  };
}

function sectionName(index: number, name?: string) {
  return name || (index === 0 ? "Page introduction" : `Section ${index + 1}`);
}

export default function VisualSections({ children, names = [] }: { children: ReactNode; names?: string[] }) {
  const { fields, editing } = useContext(Content);
  const { pathname } = useLocation();
  const design = useDesign();
  const review = useDesignReview();
  const page = getVisualPage(fields, pathname);
  const reorderHome = pathname === "/" && ["events", "story"].includes(design.order);
  if (!editing && !page && !reorderHome && !review.enabled) return <>{children}</>;

  const nodes: { id: string; label: string; node: ReactNode; dividers: ReactNode[] }[] = [];
  for (const node of Children.toArray(children)) {
    if (isValidElement(node) && node.type === SectionDivider && nodes.length) {
      nodes[nodes.length - 1].dividers.push(node);
    } else {
      const label = isValidElement<{ "data-review-label"?: string }>(node) && node.props["data-review-label"] || sectionName(nodes.length, names[nodes.length]);
      const id = names[nodes.length]?.toLowerCase().replace(/[^a-z0-9]+/g, "-") || `built-in-${nodes.length}`;
      nodes.push({ id, label, node, dividers: [] });
    }
  }
  const settings = page?.sections ?? [];
  if (reorderHome && !settings.length) {
    const target = nodes.findIndex(node => node.id === (design.order === "events" ? "upcoming-events" : "our-story"));
    if (target > 0) nodes.splice(design.order === "events" ? 1 : 2, 0, ...nodes.splice(target,1));
  }
  const ordered: VisualSection[] = [
    ...settings,
    ...nodes.filter(node => !settings.some(section => section.id === node.id)).map(node => ({ id: node.id })),
    ...(page?.blocks ?? []).filter(block => !settings.some(section => section.id === block.id)).map(block => ({ id: block.id })),
  ];
  if (pathname === "/" && review.campus && review.on(pathname, "home-order")) {
    const priority = ["hero", "prayer-at-pitt", "new-to-msa", "upcoming-events"];
    const first = priority.flatMap(id => ordered.filter(section => section.id === id));
    ordered.splice(0, ordered.length, ...first, ...ordered.filter(section => !priority.includes(section.id)));
  }
  return <>{ordered.map(section => {
    const original = nodes.find(node => node.id === (section.source ?? section.id));
    const block = page?.blocks.find(item => item.id === section.id);
    if (!original && !block) return null;
    const hidden = section.hidden || (block && (block.hidden || !isScheduled(block)));
    if (hidden && !editing) return null;
    const label = original?.label ?? block.title;
    const content = original
      ? section.source ? <ContentScope id={`section-copy-${section.id}`}>{original.node}</ContentScope> : original.node
      : <Suspense fallback={null}><VisualBlock block={block} /></Suspense>;
    const wrapper = editing || section.presentation || review.enabled;
    const selected = review.enabled && review.on(pathname, section.id);
    return <Fragment key={section.id}>
      {wrapper ? <div className={review.enabled ? "design-preview-section" : section.presentation ? "visual-section-style" : "visual-section-marker"}
        data-preview-section={review.enabled ? section.id : undefined}
        data-preview-label={review.enabled ? label : undefined}
        data-preview-balanced={selected || undefined}
        data-preview-further={selected && review.further || undefined}
        data-preview-campus={selected && review.campus || undefined}
        {...presentationProps(section.presentation)}
        data-visual-section={editing ? section.id : undefined}
        data-visual-source={editing ? section.source : undefined}
        data-visual-label={editing ? label : undefined}>
        {hidden ? <p className="msa-hidden-section">{label} · Hidden</p> : content}
        {review.enabled && !hidden && original?.dividers}
      </div> : content}
      {!review.enabled && !hidden && original?.dividers}
    </Fragment>;
  })}</>;
}
