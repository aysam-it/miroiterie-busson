import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => (
  <footer className="section-navy py-12">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-3 gap-10 mb-10">
        {/* Company */}
        <div>
          <h3 className="font-display text-xl font-bold mb-4">Miroiterie BUSSON</h3>
          <div className="flex items-start gap-2 mb-3 text-sm opacity-80">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
            168 rue de Charbonnière, 45800 Saint-Jean-de-Braye
          </div>
          <div className="flex items-center gap-2 mb-2 text-sm opacity-80">
            <Phone className="h-4 w-4 shrink-0" />
            <a href="tel:0238610484" className="hover:underline">02.38.61.04.84</a>
          </div>
          <div className="flex items-center gap-2 mb-2 text-sm opacity-80">
            <Phone className="h-4 w-4 shrink-0" />
            <a href="tel:0685083028" className="hover:underline">06.85.08.30.28</a>
          </div>
          <div className="flex items-center gap-2 text-sm opacity-80">
            <Mail className="h-4 w-4 shrink-0" />
            <a href="mailto:contact@miroiterie-busson.com" className="hover:underline">contact@miroiterie-busson.com</a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-display text-xl font-bold mb-4">Navigation</h3>
          <div className="flex flex-col gap-2 text-sm opacity-80">
            <Link to="/" className="hover:underline">Accueil</Link>
            <Link to="/urgence" className="hover:underline">Urgence Vitre Cassée</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
            <Link to="/mentions-legales" className="hover:underline">Mentions légales</Link>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h3 className="font-display text-xl font-bold mb-4">Horaires</h3>
          <div className="flex items-center gap-2 text-sm opacity-80 mb-2">
            <Clock className="h-4 w-4 shrink-0" />
            Lun – Ven : 8h – 18h
          </div>
          <p className="text-sm opacity-60 mt-4">Certifié QUALIBAT RGE</p>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10 pt-6 text-center text-xs opacity-50">
        © 2026 Miroiterie BUSSON · Tous droits réservés
      </div>
      <p className="text-center text-[11px] opacity-30 mt-3 italic">
        Site démo — © 2026 Lovable — Non finalisé
      </p>
    </div>
  </footer>
);

export default Footer;
