import ExternalLinkMark from "@/components/ExternalLinkMark";
import { usePageMeta } from "@/lib/usePageMeta";
import { SITE_NAME } from "../../shared/brand.js";
import CardOrder from "@/editor/CardOrder";
import { useChaplainDetails } from "@/hooks/useChaplainDetails";
import { PageHero } from "@/components/PageHero";
import { LinkField } from "@/editor/content";
import { TextField, itemIdentity, ContentScope, CardCopies } from "@/editor/content";
import { useIsMobile } from "@/hooks/use-mobile";
import { communityPhoto } from "@/data/communityPhotos";
import { ResourceTile } from "@/design/ResourceTile";
import { motion } from "framer-motion";
import { BookOpen, Heart, Moon, MessageSquare } from "lucide-react";
import { LINKS } from "@/config/links";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import SectionDivider from "@/components/SectionDivider";
import ArabicVerse from "@/components/ArabicVerse";
import patternImg from "@/assets/geometric-tile.svg";

const resources = [
  {
    icon: BookOpen, emoji: "📘", title: "Tips for Freshmen",
    desc: "New to Pitt? MSA students who've been there share what they wish they'd known.",
    backDesc: "Covers everything from class registration tips, best halal food spots, prayer room locations, and how to get the most out of your first semester at Pitt.",
    ctas: [
      { label: "Read the Tips", href: "/resources/new-to-pitt", internal: true },
      { label: "Google Doc", href: "https://docs.google.com/document/d/1sWSKZ-PfdgzmSeO_IcZIlhZtkpinHK4esdQSStORKNQ/edit?usp=sharing", internal: false },
    ],
    gradient: "from-[var(--gold)] to-[var(--gold-muted)]",
  },
  {
    icon: Heart, emoji: "💚", title: "Wellness Resources",
    desc: "Mental health and wellness resources for students.",
    backDesc: "Counseling services, crisis hotlines, stress management and self-care resources.",
    ctas: [{ label: "See student support", href: "#support", internal: true }],
    gradient: "from-[#0A5C46] to-[#148066]",
  },
  {
    icon: Moon, emoji: "🌙", id: "Revert Resources", title: "New to Islam",
    desc: "A guide for new Muslims and anyone learning about Islam.",
    backDesc: "Learn how to pray, connect with other Muslims and understand the basics of Islamic practice.",
    ctas: [{ label: "Read the guide", href: "/resources/new-to-islam", internal: true }],
    gradient: "from-[#14345A] to-[#11233C]",
  },
  {
    icon: MessageSquare, emoji: "💬", title: "Anonymous Suggestions",
    desc: "Send anonymous feedback to the MSA board.",
    backDesc: "Share suggestions or concerns with the board. No login is required.",
    ctas: [
      { label: "Leave feedback", href: "/contact#feedback", internal: true },
    ],
    gradient: "from-[#8A6212] to-[var(--gold-muted)]",
  },
];

const FlipCard = ({ resource, index }: { resource: typeof resources[0]; index: number }) => {
  const mobile = useIsMobile();
  const actions=resource.ctas.map(cta=><ContentScope key={cta.label} id={(cta.internal?(mobile?"Resources_4-":"Resources_14-"):(mobile?"Resources_6-":"Resources_16-"))+itemIdentity(cta,cta.label)}>
          {cta.internal?<Link to={cta.href}><TextField id={mobile?"Resources_5":"Resources_15"}>{cta.label}</TextField> →</Link>:<LinkField fieldId={mobile?"Resources_destination_1":"Resources_destination_2"} href={cta.href} target="_blank" rel="noopener noreferrer"><TextField id={mobile?"Resources_7":"Resources_17"}>{cta.label}</TextField> <ExternalLinkMark /></LinkField>}
        </ContentScope>);
    return <ResourceTile label={resource.title} detailsVisible={resource.ctas[0]?.href === "#support"}
      title={<TextField id={mobile?"Resources_1":"Resources_8"}>{resource.title}</TextField>}
      summary={<TextField id={mobile ? "Resources_2" : "Resources_9"}>{resource.desc}</TextField>}
      detailTitle={<><span aria-hidden="true"><TextField id="Resources_11">{resource.emoji}</TextField></span> <TextField id="Resources_12">{resource.title}</TextField></>}
      hint={<TextField id="Resources_10">View details →</TextField>}
      body={<TextField id={mobile?"Resources_3":"Resources_13"}>{resource.backDesc}</TextField>}
      photo={communityPhoto((["students", "lakeshore", "river-talk", "craft-detail"] as const)[index % 4]).src} tone={["pine","clay","plum","slate"][index%4]}
      primary={actions[0]} extra={actions.slice(1)}/>;
};

function resourceCard(resource: typeof resources[number], index: number) {
  return (
    <CardCopies key={resource.title} id={"Resources_22-" + itemIdentity(resource, resource.title)}>
      <FlipCard resource={resource} index={index} />
    </CardCopies>
  );
}

const Resources = () => {
  usePageMeta({title: `Resources | ${SITE_NAME}`});
  const { email, officeHours } = useChaplainDetails();
  const mobile=useIsMobile();
  return (
    <Layout names={["Page introduction", "Resource cards", "Get in touch"]}>
      {/* Hero */}
      <PageHero className="resource-page-hero overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: "200px" }} />
          <div className="absolute inset-0 gradient-mesh-gold" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
          <div className="absolute top-1/3 left-1/5 w-64 h-64 rounded-full bg-primary/8 blur-[80px]" />
          <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full bg-secondary/8 blur-[80px]" />
        </div>

        <div className="resource-page-copy main-page-inner relative z-10">
          <motion.div initial={false} className="page-hero-kicker">
            <span className="text-base">🤲</span>
          </motion.div>
          <motion.h1 initial={false} className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4"><TextField id="Resources_18">
            Resources</TextField><span className="text-gradient-gold inline-block pb-1"><TextField id="Resources_19">{""}</TextField></span>
          </motion.h1>
          <motion.p initial={false} className="font-satoshi text-base md:text-xl text-muted-foreground max-w-2xl mx-auto"><TextField id="Resources_20">
            Student guides, wellness support, and ways to get in touch.
          </TextField></motion.p>
        </div>
      </PageHero>

      {/* Resource Cards */}
      <section className="section-padding resource-section relative overflow-hidden">
        <div className="absolute inset-0 steps-surface pointer-events-none" />
        <div className="absolute inset-0 texture-cross opacity-25 pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-primary/[0.06] blur-[110px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-secondary/[0.05] blur-[90px] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="max-md:sr-only audit-resources-heading"><ContentScope id="Resources_21"><SectionHeading title="Your Resources" label="Everything You Need" /></ContentScope></div>
          <div className="resource-grid grid sm:grid-cols-2 lg:grid-cols-3">
            <CardOrder id="resources" items={[
              {title:resources[0].title, card:resourceCard(resources[0], 0)},
              {title:"Prayer", card:<CardCopies id="resource-prayer">
                <ResourceTile label="Prayer" tone="pine" photo="/photos/prayer/jummah-ballroom.webp"
                  title={<TextField id={mobile ? "Resources_23" : "Resources_26"}>Prayer</TextField>}
                  body={<TextField id={mobile ? "Resources_24" : "Resources_27"}>Daily times, Jummah and places to pray on campus.</TextField>}
                  primary={<Link to="/resources/prayer"><TextField id={mobile ? "Resources_25" : "Resources_28"}>Open prayer guide</TextField> →</Link>} />
              </CardCopies>},
              {title:"University Chaplain", card:<CardCopies id="resource-chaplain"><ResourceTile label="University Chaplain" title={<TextField id={mobile?"Resources_29":"Resources_33"}>University Chaplain</TextField>} body={<TextField id={mobile?"Resources_30":"Resources_34"}>Office hours, spiritual guidance and a space to talk.</TextField>} summary={officeHours} photo="/photos/prayer/imam-muhammad-patel.webp" tone="slate" primary={<Link to="/resources/chaplain"><TextField id={mobile?"Resources_31":"Resources_36"}>Meet the chaplain</TextField> →</Link>} extra={<LinkField fieldId="Resources_destination_3" href={"mailto:" + email}><TextField id="Resources_32">Email the chaplain</TextField> <ExternalLinkMark /></LinkField>}/></CardCopies>},
              {title:"FAQ", card:<CardCopies id="resource-faq"><ResourceTile label="FAQ" title={<TextField id={mobile?"Resources_37":"Resources_40"}>FAQ</TextField>} body={<TextField id={mobile?"Resources_38":"Resources_41"}>Answers about membership, events, prayer and campus life.</TextField>} photo={communityPhoto("hall-friends").src} tone="clay" primary={<Link to="/resources/faq"><TextField id={mobile?"Resources_39":"Resources_42"}>Read FAQ</TextField> →</Link>} /></CardCopies>},
              ...resources.slice(1).map((resource,index)=>({title:resource.title, id:resource.id, card:resourceCard(resource,index+1)})),
            ]} identity={item=>("id" in item && item.id) || item.title} label={item=>item.title}>{item=>item.card}</CardOrder>
          </div>

          <div className="mt-9 border-t border-border/70 pt-5">
            <h2 className="font-display text-2xl font-bold mb-3">Islamic guides</h2>
            <div className="divide-y divide-border/60">
              <Link to="/what-is-islam#welcome" className="flex items-center justify-between gap-3 py-3 group">
                <span><strong className="font-semibold">What is Islam?</strong><span className="block text-sm text-muted-foreground mt-1">An introduction to what Muslims believe and practice.</span></span>
                <span className="text-primary group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <section id="support" className="mt-9 border-t border-border/70 pt-5" aria-labelledby="support-heading">
            <h2 id="support-heading" className="font-display text-2xl font-bold mb-4">Student support</h2>
            <div className="space-y-4 leading-relaxed [&_a]:underline [&_a]:underline-offset-4">
              <p><strong>In crisis?</strong> Call <a href="tel:988?oai_link_source=model_response_hotline">988</a> or text <a href="sms:988?oai_link_source=model_response_hotline">988</a> to reach the Suicide &amp; Crisis Lifeline in the U.S.</p>
              <p><strong>Campus counseling.</strong> Call <a href="tel:+14126487930">412-648-7930</a> or check <a href="https://studentaffairs.pitt.edu/counseling/services">Pitt’s University Counseling Center</a> for drop-in hours.</p>
              <p><strong>Spiritual support.</strong> <Link to="/resources/chaplain">Contact Imam Muhammad Patel</Link> for a conversation or visit during office hours. {officeHours}</p>
              <a className="btn-premium mt-2 min-h-11 justify-center" target="_blank" rel="noopener noreferrer" href="https://docs.google.com/document/d/1WLQeRHtyrLR3upxWgGZJ_cnE6mGxyU9u-6iROcgSvVY/edit?usp=sharing">Open the Wellness Resources Google Doc</a>
            </div>
          </section>
        </div>
      </section>

      <SectionDivider />

      {/* Ayat */}
      <section className="section-padding-sm gradient-section-gold-soft relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: "200px" }} />
        <div className="max-w-2xl mx-auto relative z-10">
          <div className="glass-card-strong glass-glow p-8">
            <ContentScope id="Resources_48"><ArabicVerse
              arabic="رَبِّ زِدْنِي عِلْمًا"
              translation="My Lord, increase me in knowledge."
              reference="Quran 20:114"
            /></ContentScope>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
