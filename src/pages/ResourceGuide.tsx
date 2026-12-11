import { PreviewPhoto } from "@/design/PolishPreview";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import ExternalLinkMark from "@/components/ExternalLinkMark";
import "./resource-guide.css";

export type GuideChapter = { id: string; title: string; content: ReactNode };

export function GuideLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="guide-inline-link" to={to}>{children} <ArrowRight size={14} aria-hidden="true" /></Link>;
}

export function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a className="guide-inline-link" href={href} target="_blank" rel="noopener noreferrer">{children} <ExternalLinkMark /></a>;
}

export function ResourceGuide({ title, description, chapters, intro, sources }: {
  title: string; description: string; chapters: GuideChapter[]; intro?: ReactNode; sources?: ReactNode;
}) {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }));
      return () => cancelAnimationFrame(frame);
    }
  }, [hash]);
  return <Layout names={[title]}>
    <div className="reading-guide">
      <header className="reading-guide-heading">
        <Link className="reading-guide-back" to="/resources"><ArrowLeft size={16} aria-hidden="true" /> Resources</Link>
        <h1>{title}</h1>
        <p>{description}</p>
        {intro}
        {title === "New to Islam" && <PreviewPhoto id="islam-photo" photo="reflection-room" />}
        {title === "Khutbah guide" && <PreviewPhoto id="khutbah-photo" photo="river-speaker" />}
      </header>
      <div className="reading-guide-layout">
        <nav aria-label="Guide contents" className="reading-guide-toc">
          <p>On this page</p>
          <ol>{chapters.map((chapter, i) => <li key={chapter.id}><a href={"#" + chapter.id}><span>{String(i + 1).padStart(2, "0")}</span>{chapter.title}</a></li>)}</ol>
        </nav>
        <article className="reading-guide-body">
          {chapters.map((chapter, i) => <section key={chapter.id} id={chapter.id} className="reading-guide-chapter">
            <p className="reading-guide-number">Step {i + 1}</p>
            <h2>{chapter.title}</h2>
            {chapter.content}
          </section>)}
          {sources && <aside className="reading-guide-sources">{sources}</aside>}
          <div className="reading-guide-end"><GuideLink to="/resources">All resources</GuideLink><GuideLink to="/resources/chaplain">Talk to the chaplain</GuideLink></div>
        </article>
      </div>
    </div>
  </Layout>;
}
