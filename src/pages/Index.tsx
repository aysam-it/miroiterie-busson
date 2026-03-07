import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Star, Shield, MapPin, Zap, Hammer, SquareIcon, Grid2x2, Warehouse, Store } from "lucide-react";

import heroImage from "@/assets/hero-glass.jpg";
import galleryMirror from "@/assets/gallery-mirror.jpg";
import galleryWindows from "@/assets/gallery-windows.jpg";
import galleryVerriere from "@/assets/gallery-verriere.jpg";
import galleryStorefront from "@/assets/gallery-storefront.jpg";
import galleryVitrage from "@/assets/gallery-vitrage.jpg";
import galleryRepair from "@/assets/gallery-repair.jpg";

const services = [
  { icon: Hammer, title: "Vitre cassée", desc: "Remplacement rapide, tarifs assurance acceptés" },
  { icon: SquareIcon, title: "Menuiserie alu & PVC", desc: "Fenêtres, portes, baies vitrées" },
  { icon: Grid2x2, title: "Vitrage isolant", desc: "Neuf et rénovation, économies d'énergie" },
  { icon: SquareIcon, title: "Miroirs & Décoration", desc: "Sur mesure, salle de bain, décoration intérieure" },
  { icon: Warehouse, title: "Verrière d'atelier", desc: "Cloisons vitrées tendance pour intérieurs" },
  { icon: Store, title: "Agencement magasins", desc: "Vitrines et espaces commerciaux" },
];

const trustBadges = [
  { icon: Star, label: "Depuis 1981" },
  { icon: Shield, label: "Certifié RGE" },
  { icon: MapPin, label: "Orléans & Loiret" },
  { icon: Zap, label: "Réponse rapide" },
];

const reviews = [
  { name: "Jean-Pierre M.", city: "Orléans", text: "Intervention le samedi matin pour une vitre cassée. Rapide, soigné, prix correct. Je recommande !" },
  { name: "Sophie L.", city: "Saint-Jean-de-Braye", text: "Fenêtres aluminium posées parfaitement. Équipe sérieuse, chantier propre." },
  { name: "Marc D.", city: "Loiret", text: "Agencement vitrine de mon magasin nickel. La certification RGE a fait la différence." },
];

const gallery = [galleryRepair, galleryWindows, galleryVerriere, galleryMirror, galleryStorefront, galleryVitrage];
const galleryTitles = ["Remplacement de vitre", "Pose de fenêtres", "Verrière d'atelier", "Miroir sur mesure", "Vitrine commerciale", "Vitrage isolant"];

const cities = ["Orléans", "Saint-Jean-de-Braye", "Fleury-les-Aubrais", "Olivet", "Saran", "Saint-Jean-le-Blanc", "Chécy", "Malesherbes", "Loiret (45)"];

const Index = () => {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img src={heroImage} alt="Installation de vitrage professionnel" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Votre Miroitier Expert<br />dans le Loiret
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Artisan certifié QUALIBAT RGE depuis 1981 · Devis gratuit
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">Demander un devis</Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="tel:0238610484" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Appeler maintenant
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* URGENCE BANNER */}
      <a
        href="tel:0238610484"
        className="block py-3 bg-secondary text-secondary-foreground text-center font-semibold text-sm sm:text-base hover:bg-secondary/90 transition-colors"
      >
        🚨 Vitre cassée ? Appelez le 02.38.61.04.84 — 7j/7
      </a>

      {/* TRUST BADGES */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center justify-center gap-3 py-4 px-3 rounded-lg badge-glow bg-glass-light/50">
                <badge.icon className="h-5 w-5 text-glass shrink-0" />
                <span className="text-sm font-semibold text-foreground">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-center mb-4">Nos Services</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Un savoir-faire complet au service de vos projets de vitrerie et miroiterie.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((s) => (
              <div key={s.title} className="group p-6 rounded-xl bg-card shadow-glass hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border/50">
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BUSSON */}
      <section className="py-20 section-navy">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-center mb-12">Pourquoi BUSSON ?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "40 ans d'expertise locale", desc: "Depuis 1981, nous accompagnons les particuliers et professionnels du Loiret avec un savoir-faire reconnu." },
              { title: "Devis gratuit sous 24h", desc: "Nous vous répondons rapidement avec un devis clair, détaillé et sans engagement." },
              { title: "Certifié RGE = aides possibles", desc: "Notre certification QUALIBAT RGE vous donne accès aux aides financières pour vos travaux d'isolation." },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-sm opacity-70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-center mb-12">
            Quelques-unes de nos réalisations
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((img, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl aspect-square">
                <img
                  src={img}
                  alt={galleryTitles[i]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors duration-300 flex items-end">
                  <span className="text-primary-foreground text-sm font-medium p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {galleryTitles[i]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-center mb-12">Avis Clients</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.name} className="bg-card rounded-xl p-6 shadow-glass border border-border/50">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed italic">"{r.text}"</p>
                <p className="text-sm font-semibold">{r.name} <span className="text-muted-foreground font-normal">— {r.city}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ZONE */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl lg:text-4xl font-bold mb-6">Zone d'intervention</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Nous intervenons dans tout le Loiret, pour les particuliers et les professionnels.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <span key={city} className="px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 section-navy text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl lg:text-3xl font-bold mb-4">Un projet ? Contactez-nous !</h2>
          <p className="opacity-70 mb-8">Devis gratuit, réponse rapide, intervention dans tout le Loiret.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">Demander un devis</Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="tel:0238610484" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                02.38.61.04.84
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
