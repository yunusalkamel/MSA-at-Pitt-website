import { ExternalLink } from "lucide-react";

/** Use the original outlined external-link icon rather than a text arrow. */
export default function ExternalLinkMark() {
  return <ExternalLink size={13} aria-hidden="true" className="external-link-icon"
    style={{ display: "inline-block", verticalAlign: "-.1em", marginLeft: ".2em", flexShrink: 0 }} />;
}
