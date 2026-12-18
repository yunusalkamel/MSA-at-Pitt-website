import { usePageMeta } from "@/lib/usePageMeta";
import { SITE_NAME } from "../../shared/brand.js";
import { LINKS } from "@/config/links";
import CardOrder from "@/editor/CardOrder";
import { useChaplainDetails } from "@/hooks/useChaplainDetails";
import { PageHero } from "@/components/PageHero";
import { TextField, ContentScope, itemIdentity, CardCopies } from "@/editor/content";
import { useState } from "react";
import { EditorialPhoto } from "@/design/EditorialPhoto";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";
import BridgeBar from "@/components/BridgeBar";
import SectionDivider from "@/components/SectionDivider";
import ArabicVerse from "@/components/ArabicVerse";
import patternImg from "@/assets/geometric-tile.svg";
import { useSanityData } from "@/hooks/useSanityData";
import { QUERIES } from "@/lib/sanity";

interface FAQItem {
  q: string;
  a: string | React.ReactNode;
}

function ChaplainAvailability() {
  const { officeHours } = useChaplainDetails();
  return <>Imam Muhammad Patel is available {officeHours}.</>;
}

// ── Fallback content (shown while Sanity loads or if fetch fails) ──────────────
const FALLBACK_FAQS: FAQItem[] = [
  {
    q: "Do I have to be Muslim to join MSA?",
    a: "No. Everyone is welcome at MSA events.",
  },
  {
    q: "Is there a membership fee?",
    a: "No. MSA membership is completely free. Some events may have a small cost to cover food or venue (e.g. TopGolf), but joining and attending most events is free.",
  },
  {
    q: "How active do I need to be?",
    a: "There is no attendance requirement. Come to events whenever you can.",
  },
  {
    q: "What events are good for someone brand new?",
    a: <>Weekly halaqahs and socials are a good place to start. <Link to="/events" className="underline text-primary">See upcoming events.</Link></>,
  },
  {
    q: "I just took my shahada / I'm exploring Islam. Is MSA for me?",
    a: <>Yes. You are welcome to attend. Visit the <Link to="/resources/new-to-islam" className="underline text-primary">New to Islam guide</Link> or <Link to="/resources/chaplain" className="underline text-primary">contact the chaplain</Link>.</>,
  },
  {
    q: "Where can I pray on campus?",
    a: <>See <Link className="underline" to="/resources/prayer#rooms">campus prayer rooms</Link> for floors, directions and wudu facilities.</>,
  },
  {
    q: "Where can I find halal food on or near campus?",
    a: <>The <Link className="underline" to="/resources/new-to-pitt#halal-food">halal food guide</Link> lists dining halls and restaurants near campus.</>,
  },
  {
    q: "How do I stay updated on events?",
    a: (<>The best way is to join our WhatsApp announcements chat (linked on the <Link to="/join" className="text-primary underline underline-offset-2 hover:opacity-80"><TextField id="FAQ_5">Join page</TextField></Link>). You can also follow us on Instagram @msa.at.pitt, sync our Google/Apple calendar, or check the <Link to="/events" className="text-primary underline underline-offset-2 hover:opacity-80"><TextField id="FAQ_6">Events page</TextField></Link>.</>),
  },
  {
    q: "Can I get involved in leadership or organizing?",
    a: "Yes! MSA has chair positions and committee roles that open up each year. Attend events, get to know the board, and express interest. The best way to start is by showing up consistently.",
  },
  {
    q: "I'm a commuter. Is MSA still relevant to me?",
    a: <>Yes. Come when you can. The <Link to="/resources/new-to-pitt" className="underline text-primary">student guide</Link> includes parking and campus resources.</>,
  },
  {
    q: "How can I give anonymous feedback to the MSA board?",
    a: <>Send suggestions or concerns through our <Link className="underline text-primary" to="/contact#feedback">anonymous feedback form</Link>. No sign-in is required.</>,
  },
  {
    q: "Where can I find the university chaplain?",
    a: (<><ChaplainAvailability /> <Link to="/resources/chaplain" className="text-primary underline underline-offset-2 hover:opacity-80"><TextField id="FAQ_9">Visit the Chaplain page</TextField></Link> to learn more and get his contact info.</>),
  },
];

const FAQItem = ({ item, index }: { item: FAQItem; index: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      className="polish-faq-row border border-border/50 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left bg-background/60 hover:bg-background/90 transition-colors"
        aria-expanded={open}
      >
        <span className="font-display text-base md:text-lg font-semibold text-foreground">
          <TextField id="FAQ_10">{item.q}</TextField>
        </span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-primary transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: .14, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6 pt-1 font-body text-muted-foreground text-sm md:text-base leading-relaxed">
              <TextField id="FAQ_11">{item.a}</TextField>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  usePageMeta({title: `Frequently asked questions | ${SITE_NAME}`});
  const { data: sanityFAQs } = useSanityData<{ question: string; answer: string }[]>(
    QUERIES.faqItems
  );

  // Map Sanity shape → local shape, or fall back to hardcoded list
  const existing: FAQItem[] =
    sanityFAQs && sanityFAQs.length > 0
      ? sanityFAQs.map(item => {
          // Route questions with changing campus details to their canonical guides.
          const guide = /(?:chaplain|imam muhammad|imam patel)/i.test(item.question) && /(?:office hours|where|when|meet)/i.test(item.question)
            ? "Where can I find the university chaplain?"
            : /where.*pray.*campus/i.test(item.question) ? "Where can I pray on campus?"
            : /halal food/i.test(item.question) ? "Where can I find halal food on or near campus?" : null;
          return { q: item.question, a: FALLBACK_FAQS.find(entry => entry.q === guide)?.a ?? item.answer };
        })
      : FALLBACK_FAQS;
  const additions = [
    { q: "Can I come alone?", a: "Yes. Plenty of students come on their own. Say hello to a board member when you arrive and we’ll introduce you." },
    { q: "Do I need to RSVP?", a: <>Most events are open. Check the <Link className="underline" to="/events">event details</Link> for registration instructions before you come.</> },
    { q: "Can non-Muslims attend Jummah?", a: <>Yes, visitors are welcome to observe. Come a few minutes early and ask an organizer where to sit. <Link className="underline" to="/resources/prayer#jummah">Check Friday’s location.</Link></> },
  ];
  const faqs = [...existing, ...additions.filter(item => !existing.some(faq => faq.q === item.q))];

  return (
    <Layout names={["Page introduction", "Frequently asked questions", "Find support", "Next steps"]}>
      {/* Hero */}
      <PageHero className="resource-page-hero overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: "200px" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-secondary/5" />
          <BridgeBar />
        </div>
        <div className="resource-page-copy main-page-inner relative z-10">
          <div className="page-hero-kicker" aria-hidden="true" />
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4"
          ><TextField id="FAQ_13">Frequently asked </TextField><span className="text-gradient-gold italic inline-block pb-1"><TextField id="FAQ_14">questions</TextField></span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-satoshi text-xl text-muted-foreground"
          ><TextField id="FAQ_15">Answers about joining, events, prayer and student support.</TextField></motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="resource-page-actions">
            <Link to="/resources" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft size={14} /><TextField id="FAQ_16"> Back to Resources
            </TextField></Link>
            <span className="hidden sm:block text-border">·</span>
            <Link to="/resources/prayer" className="inline-flex items-center gap-2 text-sm text-primary font-semibold hover:underline"><TextField id="FAQ_17">Prayer times & spaces </TextField><ArrowRight size={13} />
            </Link>
          </motion.div>
        </div>
      </PageHero>

      {/* FAQ List */}
      <section className="section-padding relative">
        <div className="absolute inset-0 steps-surface" />
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="flex flex-col gap-3">
            <CardOrder id="faq" items={faqs} identity={(item,index)=>itemIdentity(item,index)} label={item=>item.q}>{(item,i) => (<CardCopies key={i} id={"FAQ_18-" + itemIdentity(item, i)}><FAQItem key={i} item={item} index={i} /></CardCopies>)}</CardOrder>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className="section-padding-sm gradient-section-gold-soft">
        <EditorialPhoto fieldId="faq-community-photo" photo="riverside-breakfast" />
        <div className="max-w-2xl mx-auto">
          <div className="glass-card-strong glass-glow p-8 md:p-12">
            <ContentScope id="FAQ_19"><ArabicVerse
              arabic="وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ"
              translation="When My servants ask about Me, I am near."
              reference="Quran 2:186"
            /></ContentScope>
          </div>
        </div>
      </section>

      <section className="section-padding-sm text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} /><TextField id="FAQ_20">
          Back to home
        </TextField></Link>
      </section>
    </Layout>
  );
};

export default FAQ;
