import { useAuditChange } from "@/design/audit-state";
import CardOrder from "@/editor/CardOrder";
import { useContext } from "react";
import { PhotoPageHero } from "@/components/PhotoPageHero";
import { Content, Picture, ContentScope, TextField, itemIdentity, CardCopies } from "@/editor/content";
import { motion } from "framer-motion";
import { BookOpen, PartyPopper, HeartHandshake, Globe } from "lucide-react";
import Layout from "@/components/Layout";
import GlassCard from "@/components/GlassCard";
import SectionHeading from "@/components/SectionHeading";
import SectionDivider from "@/components/SectionDivider";
import ArabicVerse from "@/components/ArabicVerse";
import OrgChart from "@/components/OrgChart";
import { usePageMeta } from "@/lib/usePageMeta";
import patternImg from "@/assets/geometric-tile.svg";
import { communityPhoto, pillarPhotos } from "@/data/communityPhotos";

const communityCards = [
  { icon: PartyPopper, title: "Social & Fun", desc: "Eid Socials, TopGolf outings, iftar gatherings of 150+ people, and dedicated brothers' & sisters' events.", gradient: "from-[#0A5C46] to-[#148066]" },
  { icon: HeartHandshake, title: "Support & Resources", desc: "Find wellness resources, tips for freshmen, and guides for new Muslims.", gradient: "from-[#14345A] to-[#11233C]" },
];
const imanCards = [
  { icon: BookOpen, title: "Faith & Spirituality", desc: "Weekly Jummah, halaqahs, Ramadan programming, and collaborations with the Islamic Center of Pittsburgh.", gradient: "from-[var(--gold)] to-[var(--gold-muted)]" },
  { icon: Globe, title: "Service & Da'wah", desc: "Service projects, volunteering, masjid partnerships, and giving back to Pittsburgh.", gradient: "from-[#8A6212] to-[#148066]" },
];

const About = () => {
  const missionAudit = useAuditChange("about-mission");
  const { editing } = useContext(Content);
  usePageMeta({
    title: "About | MSA at Pitt",
    description: "We host the prayer space, organize the iftars, run the halaqahs, and put on the events that fill the year. Founded 1997.",
  });
  return (
    <Layout names={["Page introduction", "Our story", "What drives us", "Leadership", "Get involved"]}>
      <PhotoPageHero photo={communityPhoto("river-talk").src} photoField="About_1"
        photoAlt="Students gathered for an MSA program" focus={communityPhoto("river-talk").focus}
        title={<><TextField id="About_3">We're the MSA </TextField><span className="photo-page-hero-accent"><TextField id="About_4">at Pitt.</TextField></span></>}
        description={<TextField id="About_5">A community rooted in faith, built on belonging, and open to all.</TextField>}
        note={<TextField id="About_6">Cultivate Community, Ignite Iman.</TextField>}
      />

      {/* Mission + Who We Are — same topic, no divider needed */}
      <section className="section-padding main-page-section gradient-mesh-warm relative overflow-hidden">
        <div className="absolute inset-0 texture-dots pointer-events-none" />

        <div className="main-page-inner relative z-10">
          {/* Bismillah and mission */}
          <div className="max-w-3xl mb-6 md:mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-2 flex"
            >
              <p className="font-arabic text-3xl md:text-4xl text-gradient-gold inline-block pb-2" dir="rtl"><TextField id="About_7">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </TextField></p>
            </motion.div>

            <ContentScope id="About_8"><SectionHeading title="Our Mission" center={false} className="main-page-mission" /></ContentScope>
            <p className="font-dm-sans text-muted-foreground text-lg leading-relaxed"><TextField id="About_9">
              The MSA at Pitt is the spiritual and social home for Muslim students at the University of Pittsburgh. We host the prayer space, organize the iftars, run the halaqahs, and put on events throughout the year. We make room for faith, friendship, and service in everyday college life.
            </TextField></p>
          </div>

          {/* Who We Are — 2-col reveal */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-6 md:gap-8 items-start"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.55 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3"><TextField id="About_11">
                Who We </TextField><span className="text-gradient-gold inline-block pb-1"><TextField id="About_12">Are</TextField></span>
              </h2>
              <p className="font-dm-sans text-muted-foreground text-lg leading-relaxed mb-4"><TextField id="About_13">
                The MSA at Pitt is one of the University of Pittsburgh's largest and most active student organizations. We host everything from weekly halaqahs and Friday Jummah to TopGolf outings, Eid celebrations, and iftars that fill entire halls.
              </TextField></p>
              <p className="font-dm-sans text-muted-foreground text-lg leading-relaxed mb-4"><TextField id="About_14">
                {missionAudit ? <>Our events are open to <strong>everyone.</strong></> : <>Our events draw hundreds of students each semester, and <strong>everyone is welcome.</strong></>}
              </TextField></p>
              <div className="relative group mt-6 audit-about-quote">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-[var(--radius)] opacity-20 group-hover:opacity-35 transition-opacity duration-500 blur-sm" />
                <div className="relative liquid-glass rounded-[var(--radius)] p-5">
                  <p className="font-display text-foreground font-semibold text-lg italic leading-relaxed"><TextField id="About_15">
                    "Whether you've been Muslim your whole life, just took your shahada, or you're just curious, you belong here."
                  </TextField></p>
                </div>
              </div>
              <div className="liquid-glass p-4 mt-4 border-l-2 border-primary/30">
                <p className="text-sm text-foreground italic leading-relaxed"><TextField id="About_16">
                  "A man is upon the religion of his best friend, so let one of you look at whom he befriends."
                </TextField></p>
                <p className="text-xs text-muted-foreground mt-1"><TextField id="About_17">Prophet Muhammad ﷺ (Sunan al-Tirmidhi 2378)</TextField></p>
              </div>
            </motion.div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary via-secondary to-primary rounded-3xl opacity-30 group-hover:opacity-45 transition-opacity duration-500 blur-sm" />
              <div className="polish-about-story-frame relative glass-card p-3">
                <Picture fieldId="About_10" src={communityPhoto("craft-table").src} sizes="(width < 768px) 90vw, 470px" alt="MSA community" className="rounded-2xl w-full object-cover aspect-[4/3]" loading="lazy" width={1280} height={854} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Topic change: Mission → What We Do */}
      <SectionDivider />

      {/* What We Do */}
      <section className="section-padding main-page-section relative overflow-hidden">
        <div className="absolute inset-0 steps-surface pointer-events-none" />
        <div className="absolute inset-0 texture-dots opacity-50 pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-96 h-64 rounded-full bg-secondary/[0.06] blur-[100px] pointer-events-none" />

        <div className="main-page-inner relative z-10 audit-about-focus">
          <ContentScope id="About_18"><SectionHeading title="What We Do" label="Our Focus Areas" center={false} /></ContentScope>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Left — Cultivate Community */}
            <div>
              <p className="font-display italic text-gradient-gold inline-block pb-1 text-xl mb-3 tracking-wide"><TextField id="About_19">Cultivate Community.</TextField></p>
              <div className="grid sm:grid-cols-2 gap-5">
                <CardOrder id="about-community" items={communityCards} identity={item=>item.title} label={item=>item.title}>{(item,i) => (<CardCopies key={item.title} id={"About_20-" + itemIdentity(item, item.title)}><GlassCard key={item.title} delay={i * 0.08}>
                    <Picture fieldId="focus-photo" src={communityPhoto(pillarPhotos.community[i]).src} alt="" loading="lazy" width={460} height={250} sizes="(width < 640px) 90vw, (width < 768px) 44vw, 240px" className="community-card-photo"/>
                    <div className={`bg-gradient-to-br ${item.gradient} w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                      <item.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2"><TextField id="About_21">{item.title}</TextField></h3>
                    <p className="font-satoshi text-muted-foreground text-sm leading-relaxed"><TextField id="About_22">{item.desc}</TextField></p>
                  </GlassCard></CardCopies>)}</CardOrder>
              </div>
            </div>
            {/* Right — Ignite Iman */}
            <div>
              <p className="font-display italic text-gradient-aura inline-block pb-1 text-xl mb-3 tracking-wide"><TextField id="About_23">Ignite Iman.</TextField></p>
              <div className="grid sm:grid-cols-2 gap-5">
                <CardOrder id="about-iman" items={imanCards} identity={item=>item.title} label={item=>item.title}>{(item,i) => (<CardCopies key={item.title} id={"About_24-" + itemIdentity(item, item.title)}><GlassCard key={item.title} delay={0.16 + i * 0.08}>
                    <Picture fieldId="focus-photo" src={communityPhoto(pillarPhotos.iman[i]).src} style={{ objectPosition: communityPhoto(pillarPhotos.iman[i]).focus }} alt="" loading="lazy" width={460} height={250} sizes="(width < 640px) 90vw, (width < 768px) 44vw, 240px" className="community-card-photo"/>
                    <div className={`bg-gradient-to-br ${item.gradient} w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                      <item.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2"><TextField id="About_25">{item.title}</TextField></h3>
                    <p className="font-satoshi text-muted-foreground text-sm leading-relaxed"><TextField id="About_26">{item.desc}</TextField></p>
                  </GlassCard></CardCopies>)}</CardOrder>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topic change: Focus areas → Leadership */}
      <SectionDivider />

      {/* Leadership */}
      <section className="section-padding main-page-section gradient-mesh-warm relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: '200px' }} />
        <div className="main-page-inner relative z-10">
          <ContentScope id="About_27"><SectionHeading title="Your MSA Leadership" label="The Board" center={false} /></ContentScope>
          <OrgChart />
        </div>
      </section>

      {/* Topic change: Leadership → Closing */}
      <SectionDivider />

      <section className="section-padding-sm gradient-section-gold-soft">
        <Picture fieldId="community-banner" src="/photos/brand/banner.webp" srcSet="/photos/brand/banner-760.webp 760w, /photos/brand/banner.webp 1774w"
          sizes="(max-width: 767px) 94vw, min(94vw, 1024px)" width={1774} height={444} loading="lazy"
          alt="Cultivate community, ignite iman. A collage of MSA at Pitt events."
          className="main-page-inner w-full h-auto rounded-xl" />
        {editing && (
          <ContentScope id="About_28"><ArabicVerse
            arabic="يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا"
            translation="O mankind, We created you from male and female and made you peoples and tribes that you may know one another."
            reference="Quran 49:13"
          /></ContentScope>
        )}
      </section>
    </Layout>
  );
};

export default About;
