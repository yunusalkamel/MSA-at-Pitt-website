import { ResourceGuide, GuideLink, Source, type GuideChapter } from "./ResourceGuide";
import { usePageMeta } from "@/lib/usePageMeta";
import { BookOpen, ArrowUpRight } from "lucide-react";

const chapters: GuideChapter[] = [
  { id: "shahada", title: "Becoming Muslim", content: <>
    <p>Islam means worshipping Allah alone. If you believe in the oneness of Allah and that Muhammad ﷺ is His messenger, you can enter Islam by sincerely saying the <strong>shahada</strong> (declaration of faith).</p>
    <blockquote className="guide-quote">
      <p className="guide-arabic" lang="ar" dir="rtl">أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ</p>
      <p className="guide-transliteration">Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasul Allah.</p>
      <p>I testify that there is no deity worthy of worship except Allah, and that Muhammad is His messenger.</p>
    </blockquote>
    <p>No ceremony or certificate is required to become Muslim. If you would like help saying the shahada or have questions, <GuideLink to="/resources/chaplain">talk to our chaplain</GuideLink>. You can explore the beliefs of Islam in our <GuideLink to="/what-is-islam#welcome">introduction to Islam</GuideLink> first.</p>
  </> },
  { id: "basics", title: "What to learn first", content: <>
    <p>Start with the five pillars, the foundational acts of worship:</p>
    <ul><li><strong>Shahada:</strong> the declaration of faith.</li><li><strong>Salah:</strong> the five daily prayers.</li><li><strong>Zakah:</strong> obligatory charity when its conditions are met.</li><li><strong>Sawm:</strong> fasting during Ramadan, with exemptions for those who qualify.</li><li><strong>Hajj:</strong> pilgrimage to Makkah once in a lifetime if able.</li></ul>
    <p>The six articles of faith are belief in Allah, His angels, His revealed books, His messengers, the Last Day, and divine decree. See <Source href="https://sunnah.com/muslim:8a">Sahih Muslim 8a</Source>.</p>
    <p>You are not expected to know every ruling immediately. Learn the essentials first and ask someone knowledgeable about your individual circumstances.</p>
  </> },
  { id: "prayer", title: "Learn to pray", content: <>
    <p>There are five daily prayers: Fajr (dawn), Dhuhr (midday), Asr (afternoon), Maghrib (sunset), and Isha (night). Start by learning when to pray and how to prepare.</p>
    <ol><li><strong>Wudu:</strong> ritual washing before prayer. Learn when it is required and how to perform it.</li><li>Face the qiblah (towards the Kaaba in Makkah) and cover appropriately for prayer.</li><li>Learn the movements and recitations of salah, beginning with Al-Fatihah. Ask someone to demonstrate and practice with you.</li></ol>
    <p>Prayer rooms, times, and Friday prayer information are on the <GuideLink to="/resources/prayer">Prayer at Pitt page</GuideLink>. Our students or chaplain can walk you through the prayer in person.</p>
  </> },
  { id: "daily-life", title: "Build everyday habits", content: <>
    <ul><li>Make the daily prayers part of your schedule. Set reminders if helpful.</li><li>Read a little Quran in a language you understand, then learn to recite the Arabic.</li><li>Learn about halal food, Ramadan and personal conduct as questions come up. Our <GuideLink to="/resources/new-to-pitt">student guide</GuideLink> includes local resources.</li><li>Make du'a (personal supplication) in your own words.</li></ul>
    <p>Family, work, health and school circumstances differ. Ask the chaplain before assuming a difficult situation has only one solution.</p>
  </> },
  { id: "community", title: "Find people at Pitt", content: <>
    <p>You do not have to learn alone. MSA events are open to you, whether you are exploring Islam or have been Muslim for years. No membership registration is required to come to most gatherings.</p>
    <ul><li><GuideLink to="/events">Upcoming events and halaqahs</GuideLink></li><li><GuideLink to="/resources/chaplain">University chaplain and office hours</GuideLink></li><li><GuideLink to="/contact">Contact the MSA</GuideLink></li><li><GuideLink to="/resources/faq">Frequently asked questions</GuideLink></li></ul>
  </> },
  { id: "keep-learning", title: "Keep learning", content: <>
    <p>Try a small, consistent reading routine. Begin with Al-Fatihah, the short surahs at the end of the Quran, and the life of Prophet Muhammad ﷺ. A teacher can help you understand the context of what you read.</p>
  </> },
];

function StartingResources() {
  return <section className="islam-starting-resources" aria-labelledby="islam-starting-resources-title">
    <h2 id="islam-starting-resources-title">Helpful resources</h2>
    <div className="islam-resource-links">
      <a target="_blank" rel="noopener noreferrer" className="islam-yaqeen-link" href="https://yaqeeninstitute.org/series/five-pillars-of-islam">
        <img src="/photos/brand/yaqeen-institute.svg" alt="Yaqeen Institute" width="2021" height="294" />
        <strong>Five Pillars Made Plain <ArrowUpRight size={16} aria-hidden="true" /></strong>
        <span>A short video series on the core practices of Islam.</span>
      </a>
      <div className="islam-resource-list">
        <a target="_blank" rel="noopener noreferrer" href="https://quran.com/">
          <BookOpen size={20} aria-hidden="true" />
          <span><strong>Quran.com</strong><small>Read a translation or listen to recitation.</small></span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://revert-resources.carrd.co/">
          <BookOpen size={20} aria-hidden="true" />
          <span><strong>More resources for new Muslims</strong><small>Explore a collection of beginner guides.</small></span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>;
}

export default function NewToIslam() {
  usePageMeta({ title: "New to Islam | MSA at Pitt", description: "A practical guide to becoming Muslim, daily prayers, Islamic beliefs and finding community at Pitt." });
  return <ResourceGuide className="new-to-islam-guide" title="New to Islam" description="Learn how to take the shahada, start praying, and find people at Pitt who can help along the way." chapters={chapters} intro={<StartingResources />} sources={<p>References: <Source href="https://quran.com/5/6">Quran 5:6 (wudu)</Source>, <Source href="https://quran.com/4/103">4:103 (prayer)</Source>, <Source href="https://sunnah.com/muslim:8a">Sahih Muslim 8a</Source>. For personal religious guidance, speak with the chaplain.</p>} />;
}
