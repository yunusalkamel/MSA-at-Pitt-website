import { usePageMeta } from "@/lib/usePageMeta";
import { SITE_NAME } from "../../shared/brand.js";
import { PageHero } from "@/components/PageHero";
import { TextField } from "@/editor/content";
import { Link } from "react-router-dom";
import { Calendar, Home, Images, Users } from "lucide-react";
import Layout from "@/components/Layout";
import patternImg from "@/assets/geometric-tile.svg";

export default function NotFound({ album = false }: { album?: boolean }) {
  usePageMeta({ title: `${album ? "Album" : "Page"} not found | ${SITE_NAME}`, noindex: true });
  return (
    <Layout>
      <PageHero className="error-page overflow-hidden">
        <div className="absolute inset-0 gradient-mesh-gold pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: "200px" }} />
        <div className="error-card glass-card-strong relative">
          <p className="error-code font-display font-bold text-primary"><TextField id="NotFound_1">404</TextField></p>
          <h1 className="font-display font-bold text-foreground">
            {album ? <TextField id="GalleryAlbum_5">Album Not Found</TextField> : <TextField id="NotFound_2">Page Not Found</TextField>}
          </h1>
          <p className="error-copy text-muted-foreground">
            {album ? <TextField id="GalleryAlbum_missing">This album may have moved. Browse the gallery to find event photos.</TextField> : <TextField id="NotFound_3">
              The page you're looking for may have moved or doesn't exist. Let's get you back on track.
            </TextField>}
          </p>
          <div className="error-actions">
            {album ? <Link to="/gallery" className="btn-premium">
              <Images size={16} aria-hidden="true" /><TextField id="GalleryAlbum_4">All Albums</TextField>
            </Link> : <Link to="/" className="btn-premium">
              <Home size={16} aria-hidden="true" /><TextField id="NotFound_4">Go Home</TextField>
            </Link>}
            <Link to="/events" className="btn-premium-secondary">
              <Calendar size={16} aria-hidden="true" /><TextField id="NotFound_5">Events</TextField>
            </Link>
            <Link to={album ? "/" : "/join"} className="btn-premium-secondary">
              {album ? <><Home size={16} aria-hidden="true" /><TextField id="NotFound_4">Go Home</TextField></> : <><Users size={16} aria-hidden="true" /><TextField id="NotFound_6">Join MSA</TextField></>}
            </Link>
          </div>
        </div>
      </PageHero>
    </Layout>
  );
}
