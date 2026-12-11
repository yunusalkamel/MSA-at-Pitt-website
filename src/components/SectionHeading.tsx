import { TextField } from "@/editor/content";
import { useAuditChange } from "@/design/audit-state";
import { usePolish } from "@/design/polish-state";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

const SectionHeading = ({ label, title, subtitle, center = true, className = "" }: SectionHeadingProps) => {
  const quiet = useAuditChange("quiet-motion");
  const gentle = usePolish("heading-motion");
  return (
    <motion.div
      initial={quiet ? false : gentle ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: gentle ? .18 : .45 }}
      className={`section-heading mb-6 md:mb-8 ${center ? "text-center" : ""} ${className}`}
    >
      {label && (
        // Eyebrow: Jakarta Sans 800, 11px, 0.13em tracking — per Bridge v2 spec
        // Dark mode: gold at 50% opacity (matches design file's dark label treatment)
        <span className="eyebrow text-jannah-mid dark:text-msa-gold/60 mb-3 block">
          <TextField id="SectionHeading_1">{label}</TextField>
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight">
        <TextField id="SectionHeading_2">{title}</TextField>
      </h2>
      {subtitle && (
        // Subtitle in DM Sans — reading sans for sustained body copy
        <p className="font-dm-sans mt-3 text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          <TextField id="SectionHeading_3">{subtitle}</TextField>
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
