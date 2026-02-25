import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Clock, Shield, CheckCircle, AlertTriangle } from "lucide-react";

import heroUrgence from "@/assets/hero-urgence.jpg";

const steps = [
  { num: "1", title: "Appelez-nous", desc: "Un conseiller vous répond immédiatement et évalue votre situation." },
  { num: "2", title: "Intervention rapide", desc: "Notre technicien se déplace dans les meilleurs délais sur votre site." },
  { num: "3", title: "Problème résolu", desc: "Remplacement et sécurisation de votre vitrage. Facturation claire." },
];

const guarantees = [
  { icon: Clock, text: "Intervention rapide 7j/7" },
  { icon: Shield, text: "Prise en charge assurance" },
  { icon: CheckCircle, text: "Devis gratuit sur place" },
];

const Urgence = () => {
  return (
    <main>
      {/* HERO URGENCE */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <img src={heroUrgence} alt="Vitre cassée urgence" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 urgence-overlay" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-urgent/20 text-urgent-foreground px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-urgent/30">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-sm font-semibold">Urgence Vitrerie</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Vitre Cassée ?<br />On Intervient Vite.
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Artisan miroitier depuis 1981 · Intervention rapide dans tout le Loiret · Prise en charge assurance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="urgent" size="xl" asChild>
              <a href="tel:0238610484" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Appeler maintenant — 02.38.61.04.84
              </a>
            </Button>
          </div>
          <p className="text-primary-foreground/50 text-sm mt-4">Disponible 7j/7 · Devis gratuit</p>
        </div>
      </section>

      {/* GUARANTEES */}
      <section className="py-8 bg-urgent/5 border-y border-urgent/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {guarantees.map((g) => (
              <div key={g.text} className="flex items-center justify-center gap-3 py-3">
                <g.icon className="h-5 w-5 text-urgent shrink-0" />
                <span className="text-sm font-semibold">{g.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-center mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
            En 3 étapes simples, votre problème est résolu.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-14 h-14 rounded-full bg-urgent/10 text-urgent font-display font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                  {s.num}
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SITUATIONS */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-center mb-12">
            Nous intervenons pour
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              "Vitre cassée suite à effraction",
              "Bris de glace accidentel",
              "Vitrage fissuré ou fêlé",
              "Porte vitrée brisée",
              "Vitrine de magasin endommagée",
              "Double vitrage défaillant",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 bg-card rounded-lg p-4 border border-border/50">
                <CheckCircle className="h-5 w-5 text-trust shrink-0" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 bg-urgent/5 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl lg:text-3xl font-bold mb-4">
            N'attendez plus, appelez-nous !
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Notre équipe est prête à intervenir. Devis gratuit, prise en charge assurance, intervention rapide.
          </p>
          <Button variant="urgent" size="xl" asChild>
            <a href="tel:0238610484" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              02.38.61.04.84
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Urgence;
