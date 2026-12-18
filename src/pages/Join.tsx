import CardOrder from "@/editor/CardOrder";
import { PageHero } from "@/components/PageHero";
import { LinkField, Picture, TextField, ContentScope, itemIdentity, CardCopies } from "@/editor/content";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, ArrowRight, CheckCircle2, Users, Calendar, Heart, MessageCircle } from "lucide-react";
import MembershipForm from "@/components/MembershipForm";
import Layout from "@/components/Layout";
import BridgeBar from "@/components/BridgeBar";
import SectionDivider from "@/components/SectionDivider";
import ArabicVerse from "@/components/ArabicVerse";
import patternImg from "@/assets/geometric-tile.svg";
import { LINKS } from "@/config/links";
import { communityPhoto, type PhotoId } from "@/data/communityPhotos";
import { usePageMeta } from "@/lib/usePageMeta";

const steps = [
  {
    num: "02",
    headline: "WhatsApp announcements",
    copy: "Join our main WhatsApp announcements chat for event updates, reminders, and everything MSA.",
    cta: "Join Announcements Chat",
    href: LINKS.whatsappAnnouncements,
  },
  {
    num: "03",
    headline: "Brothers’ and sisters’ chats",
    copy: "Choose the brothers’ or sisters’ WhatsApp chat on the membership form. A board member will add you.",
    form: true,
  },
  {
    num: "04",
    headline: "Follow along!",
    copy: "See event recaps, reminders, and what we're up to between gatherings.",
    socials: true,
  },
];

const whatHappensNext = [
  {
    icon: Calendar,
    title: "Events and activities",
    photo: "gala-group" as PhotoId,
    desc: "You'll hear about iftars, Eid socials, TopGolf, and game nights first.",
  },
  {
    icon: Users,
    title: "Meet other students",
    photo: "campus-friends" as PhotoId,
    desc: "Meet other Muslim students at Pitt at socials, study sessions and outings.",
  },
  {
    icon: Heart,
    title: "Support when you need it",
    photo: "halaqa-circle" as PhotoId,
    desc: "Reach out if you're dealing with academic stress, missing home, or have questions about faith.",
  },
  {
    icon: MessageCircle,
    title: "A voice in the community",
    photo: "volunteers" as PhotoId,
    desc: "Suggest events, join committees, share ideas. MSA is shaped by its members.",
  },
];

const Join = () => {
  usePageMeta({
    title: "Join the MSA | MSA at Pitt",
    description: "Come to an MSA at Pitt event. Browse upcoming gatherings, get updates, or register as a member.",
  });
  const prefersReduced = useReducedMotion();
  return (
    <Layout names={["Page introduction", "Membership form", "Ways to join", "Find your people", "What to expect", "Get in touch"]}>
      {/* Hero */}
      <PageHero className="join-hero relative overflow-x-hidden text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 gradient-mesh-gold" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: '220px' }} />
          <BridgeBar />
          <div className="absolute top-1/4 left-1/5 w-72 h-72 rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full bg-secondary/8 blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-body text-xs uppercase tracking-[0.3em] text-primary font-semibold page-hero-kicker"
          ><TextField id="Join_4">
            Get involved
          </TextField></motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight px-2"
          ><TextField id="Join_5">
            Wherever you are,
            </TextField> <br />
            <span className="join-hero-line inline-block text-gradient-gold italic"><TextField id="Join_6">you belong here.</TextField></span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-dm-sans text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed"
          ><TextField id="Join_7">
            Everyone is welcome at our events, members and nonmembers alike. Check the event details to see if you need to RSVP.
          </TextField></motion.p>

          <div className="join-hero-actions flex flex-wrap justify-center">
            <Link to="/events" className="btn-premium text-sm px-5 py-2.5">See upcoming events <ArrowRight size={15} aria-hidden="true" /></Link>
            <a href="#membership-form" className="btn-premium-secondary text-sm px-5 py-2.5">Register as a member <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </PageHero>

      <div className="section-padding-sm">
        <MembershipForm />
      </div>

      {/* Steps — pulled in tight to the hero */}
      <section id="join-options" className="join-steps section-padding relative overflow-hidden">
        <div className="absolute inset-0 steps-surface pointer-events-none" />
        <div className="absolute inset-0 texture-cross opacity-25 pointer-events-none" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-primary/[0.07] blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-secondary/[0.06] blur-[90px] pointer-events-none" />

        <div className="max-w-2xl mx-auto relative z-10">
          <div className="space-y-0">
            <CardOrder id="join-steps" items={steps} identity={item=>item.num} label={item=>item.headline}>{(step,i) => (<CardCopies key={step.num} id={"Join_9-" + itemIdentity(step, step.num)}><motion.div
                key={step.num}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.42, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="join-step flex">

                  <div className="flex-1 min-w-0 pt-1.5">
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 leading-tight">
                      <TextField id="Join_11">{step.headline}</TextField>
                    </h3>
                    <p className="font-dm-sans text-muted-foreground text-base leading-relaxed mb-5"><TextField id="Join_12">{step.copy}</TextField></p>

                    {"cta" in step && step.cta && (
                      <div className="flex flex-col sm:flex-row items-start gap-3">
                        <LinkField fieldId="join-step-link" href={step.href} target="_blank" rel="noopener noreferrer" className="btn-premium">
                          <TextField id="Join_13">{step.cta}</TextField>
                        </LinkField>
                      </div>
                    )}
                    {step.form && <a className="underline underline-offset-4" href="#membership-form">Choose a group chat</a>}
                    {step.socials && (
                      <div className="flex flex-wrap gap-3">
                        <LinkField fieldId="join-instagram" href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="btn-premium-secondary text-sm px-5 py-2.5">
                          <TextField id="Join_18"> Instagram
                        </TextField></LinkField>
                        <LinkField fieldId="join-linktree" href={LINKS.linktree} target="_blank" rel="noopener noreferrer" className="btn-premium-secondary text-sm px-5 py-2.5">
                          <ExternalLink size={15} /><TextField id="Join_19"> Linktree
                        </TextField></LinkField>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div></CardCopies>)}</CardOrder>
          </div>
        </div>
      </section>

      {/* Topic change: Steps → What happens next */}
      <SectionDivider />

      {/* What happens next */}
      <section className="section-padding gradient-section-gold-soft relative overflow-hidden">
        <div className="absolute inset-0 texture-dots opacity-40 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-5 md:mb-9">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-body text-xs uppercase tracking-[0.2em] text-primary/70 font-semibold mb-2"><TextField id="Join_20">Around campus</TextField></p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground"><TextField id="Join_21">Life with the MSA</TextField></h2>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <CardOrder id="join-next" items={whatHappensNext} identity={item=>item.title} label={item=>item.title}>{(item,i) => (<CardCopies key={item.title} id={"Join_22-" + itemIdentity(item, item.title)}><motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="join-community-card rounded-2xl flex flex-col gap-3"
              >
                <Picture fieldId="join-community-photo" src={communityPhoto(item.photo).src} alt=""
                  width={460} height={280} loading="lazy" decoding="async"
                  sizes="(width < 640px) 90vw, (width < 1024px) 45vw, 280px"
                  style={{ objectPosition: communityPhoto(item.photo).focus }} />
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="font-body font-bold text-sm mb-1"><TextField id="Join_23">{item.title}</TextField></p>
                  <p className="font-dm-sans text-muted-foreground text-xs leading-relaxed"><TextField id="Join_24">{item.desc}</TextField></p>
                  {item.icon === Heart && <p className="mt-2 flex flex-wrap gap-4 text-sm underline underline-offset-4">
                    <Link to="/resources/chaplain">Chaplain</Link>
                    <Link to="/resources#support">Student support</Link>
                  </p>}
                </div>
              </motion.div></CardCopies>)}</CardOrder>
          </div>

          {/* Confirmation CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.45 }}
            className="mt-10 glass-card-strong rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6"
          >
            <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 size={22} className="text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="font-display text-xl font-bold text-foreground mb-1"><TextField id="Join_25">See you at the next event.</TextField></p>
              <p className="font-dm-sans text-muted-foreground text-sm leading-relaxed"><TextField id="Join_26">
                Come whenever you can, insha’Allah.
              </TextField></p>
            </div>
            <Link to="/events" className="btn-premium flex-shrink-0">See upcoming events <ArrowRight size={15} aria-hidden="true" /></Link>
          </motion.div>
        </div>
      </section>

      {/* Closing — Hadith on benefit to others, fits Join page */}
      <section className="section-padding-sm gradient-section-emerald-soft">
        <div className="max-w-2xl mx-auto">
          <div className="glass-card-strong glass-glow p-7">
            <ContentScope id="Join_30"><ArabicVerse
              arabic="خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ"
              translation="The best of people are those who are most beneficial to others."
              reference="Hadith · Sahih al-Jami 3289"
            /></ContentScope>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Join;
