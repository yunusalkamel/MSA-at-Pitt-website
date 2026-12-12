import { useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { ResourceGuide, GuideLink, Source, type GuideChapter } from "./ResourceGuide";
import { usePageMeta } from "@/lib/usePageMeta";

const items = ["Confirm the time, venue and speaking arrangements with the Jummah organizer.", "Choose one central message and verify its sources.", "Prepare the opening, first khutbah, pause and second khutbah.", "Practice aloud, including the Arabic passages.", "Ask a knowledgeable person to review any unfamiliar religious material."];
const checklistKey = "msa-khutbah-checklist-v1";
const topics = [
  { title: "Maintaining prayer during a busy semester", ref: "Quran 4:103", href: "https://quran.com/4/103" },
  { title: "Charity and responsibility to our neighbors", ref: "Quran 2:177", href: "https://quran.com/2/177" },
  { title: "Patience through difficulty", ref: "Quran 2:153", href: "https://quran.com/2/153" },
  { title: "Speaking well and treating people kindly", ref: "Quran 17:53", href: "https://quran.com/17/53" },
  { title: "Repentance and hope in Allah’s mercy", ref: "Quran 39:53", href: "https://quran.com/39/53" },
  { title: "Putting knowledge into practice", ref: "Quran 61:2–3", href: "https://quran.com/61/2-3" },
];
const outline = "First khutbah\nPraise Allah; bear witness; send blessings upon the Prophet ﷺ; advise taqwa.\nIntroduce one topic. Read and explain a relevant verse or verified hadith. Give practical advice.\nSit briefly.\nSecond khutbah\nPraise Allah; send blessings upon the Prophet ﷺ; reiterate the reminder; make du’a.\nConclude and prepare for prayer.";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState("");
  return <button type="button" className="guide-copy" onClick={async () => { try { await navigator.clipboard.writeText(value); setStatus("Copied"); } catch { setStatus("Copy unavailable"); } }}><Copy size={15} aria-hidden="true" /> <span aria-live="polite">{status || label}</span></button>;
}
function Checklist() {
  const [checked, setChecked] = useState<number[]>(() => { try { const saved = JSON.parse(localStorage.getItem(checklistKey) || "[]"); return Array.isArray(saved) ? saved.filter((i) => Number.isInteger(i) && i >= 0 && i < items.length) : []; } catch { return []; } });
  const update = (next: number[]) => { setChecked(next); try { localStorage.setItem(checklistKey, JSON.stringify(next)); } catch { /* Optional device storage. */ } };
  return <><ul className="guide-checklist">{items.map((item, i) => <li key={item}><label><input type="checkbox" checked={checked.includes(i)} onChange={e => update(e.target.checked ? [...checked, i] : checked.filter(n => n !== i))} /><span>{item}</span></label></li>)}</ul><div className="guide-tool"><span className="text-sm text-muted-foreground">{checked.length} of {items.length} ready · saved on this device</span><button onClick={() => update([])}><RotateCcw size={15} /> Reset</button><CopyButton value={outline} label="Copy khutbah outline" /></div></>;
}
function Passage({ arabic, transliteration, meaning, reference, href }: { arabic: string; transliteration: string; meaning: string; reference?: string; href?: string }) {
  const [show, setShow] = useState(true);
  return <blockquote className="guide-quote"><p className="guide-arabic" lang="ar" dir="rtl">{arabic}</p>{show && <p className="guide-transliteration">{transliteration}</p>}<p>{meaning}</p>{href && <p><Source href={href}>{reference}</Source></p>}<div className="guide-tool"><button type="button" onClick={() => setShow(v => !v)} aria-pressed={show}>{show ? "Hide" : "Show"} transliteration</button><CopyButton value={arabic} label="Copy Arabic" /></div></blockquote>;
}
function TopicIdeas() {
  const [index, setIndex] = useState(0);
  const topic = topics[index];
  return <div className="guide-quote"><h3 className="!mt-0">{topic.title}</h3><p><Source href={topic.href}>{topic.ref}</Source></p><div className="guide-tool"><button onClick={() => setIndex((index + 1) % topics.length)}>Another topic</button><CopyButton value={topic.title + "\n" + topic.ref} label="Copy topic" /></div></div>;
}
const chapters: GuideChapter[] = [
  { id: "prepare", title: "Prepare", content: <><p>Confirm the arrangements in advance. At Pitt, Jummah is usually in the O’Hara Ballroom on Fridays. Check the <GuideLink to="/resources/prayer">prayer page</GuideLink> for current information.</p><Checklist /><p>Practices and requirements can differ between schools of Islamic law. Confirm the format and required Arabic with the chaplain or your local imam before delivering the khutbah.</p></> },
  { id: "opening", title: "Open the first khutbah", content: <><p>Begin with praise of Allah, the testimony of faith, blessings on the Prophet ﷺ and a reminder to have taqwa. An opening from the Sunnah can be found in <Source href="https://sunnah.com/abudawud:2118">Sunan Abi Dawud 2118</Source>. Learn it with someone familiar with the Arabic.</p><Passage arabic="يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ" transliteration="Ya ayyuha alladhina amanu ittaqu Allaha haqqa tuqatihi wa la tamutunna illa wa antum muslimun." meaning="Meaning: Believers, be mindful of Allah as He deserves, and do not die except in a state of submission to Him." reference="Quran 3:102" href="https://quran.com/3/102" /></> },
  { id: "message", title: "Deliver the main message", content: <><p>Keep the reminder focused. The aim is to benefit the congregation, not cover every possible point on a subject.</p><ol><li>State the topic in one sentence.</li><li>Recite a relevant verse or verified hadith.</li><li>Explain its meaning and context.</li><li>Connect it to a real situation students may face.</li><li>End with one action the congregation can take.</li></ol><TopicIdeas /></> },
  { id: "pause", title: "Sit briefly", content: <><p>Finish the first khutbah and sit briefly before standing for the second. This separation follows the Prophet’s ﷺ practice. See <Source href="https://sunnah.com/muslim:862">Sahih Muslim 862</Source>.</p></> },
  { id: "second", title: "Deliver the second khutbah", content: <><p>Praise Allah again, send blessings on the Prophet ﷺ, remind the congregation of taqwa and reaffirm the main lesson. Make du'a for Muslims and for the community.</p><Passage arabic="رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ" transliteration="Rabbana atina fi al-dunya hasanatan wa fi al-akhirati hasanatan wa qina ‘adhaba al-nar." meaning="Meaning: Our Lord, grant us good in this world and good in the next, and protect us from the punishment of the Fire." reference="Quran 2:201" href="https://quran.com/2/201" /></> },
  { id: "close", title: "Conclude and prepare for prayer", content: <><p>Conclude clearly and coordinate with the person giving the iqamah. If you are leading the prayer as well, verify the arrangements beforehand.</p><p>Practice your delivery at a natural pace, avoid unnecessary digressions, and use reliable sources. A concise khutbah is encouraged; see <Source href="https://sunnah.com/muslim:869">Sahih Muslim 869</Source>.</p></> },
  { id: "review", title: "Review your sources", content: <><p>Check verse numbers, Arabic pronunciation, hadith authenticity, and the context of any quotations. Do not present your own interpretation as an established religious ruling. Ask the <GuideLink to="/resources/chaplain">university chaplain</GuideLink> if you are unsure.</p><CopyButton value={outline} label="Copy the full outline" /></> },
];
export default function KhutbahGuide() {
  usePageMeta({ title: "Khutbah guide | MSA at Pitt", description: "A step-by-step preparation guide for student Jummah khateebs, with an outline, checklist and references.", noindex: true });
  return <ResourceGuide title="Khutbah guide" description="For students preparing to deliver a Friday khutbah. Follow the outline, check the sources and practice before Jummah." chapters={chapters} sources={<p>Structure adapted from the <Source href="https://cmumsa.org/khutbah-guide">CMU MSA khutbah guide</Source>. The passages and references above are provided for study, not as a substitute for instruction from a qualified imam.</p>} />;
}
