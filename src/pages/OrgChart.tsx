import { EditorialPhoto } from "@/design/EditorialPhoto";
import { PageHero } from "@/components/PageHero";
import { ContentScope, TextField } from "@/editor/content";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import BridgeBar from "@/components/BridgeBar";
import OrgChart from "@/components/OrgChart";
import patternImg from "@/assets/geometric-tile.svg";
import { usePageMeta } from "@/lib/usePageMeta";

/**
 * /board — public-facing roster view.
 *
 * The previous version was an editable internal tool that wrote to
 * localStorage and was reachable by direct URL. That's now replaced with a
 * read-only presentation that pulls names from Sanity (single source of
 * truth) via the shared OrgChart component used on /about.
 *
 * If you need the old name-entry workspace back, keep a separate non-public
 * route protected by Vercel Password Protection or move it into Sanity Studio.
 */
const BoardPage = () => {
  usePageMeta({
    title: "Board | MSA at Pitt",
    description: "Meet the MSA at Pitt board. Executive board, committee chairs, and the Community Engagement Council.",
  });

  return (
    <Layout>
      {/* Hero */}
      <PageHero className="relative text-center overflow-hidden">
        <div className="absolute inset-0 gradient-mesh-gold" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: "200px" }} />
        <BridgeBar />
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs uppercase tracking-[0.3em] text-primary font-semibold page-hero-kicker"><TextField id="OrgChart_2">
            Leadership
          </TextField></motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4 px-2 leading-[1.05]"><TextField id="OrgChart_3">
            MSA </TextField><span className="text-gradient-gold inline-block pb-1"><TextField id="OrgChart_4">Board</TextField></span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed"><TextField id="OrgChart_5">
            The students running the show this year.
          </TextField></motion.p>
        </div>
      </PageHero>

      <section className="section-padding !pt-6">
        <div className="max-w-5xl mx-auto">
          <EditorialPhoto fieldId="board-community-photo" photo="meeting" />
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="polish-board-frame glass-card rounded-2xl p-6 md:p-10">
            <OrgChart />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BoardPage;
