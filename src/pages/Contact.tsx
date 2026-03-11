import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Démo — formulaire non actif");
  };

  return (
    <main className="pt-20">
      {/* HEADER */}
      <section className="py-16 section-navy text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">Contactez-nous</h1>
          <p className="text-navy-foreground/70 max-w-lg mx-auto">
            Demandez un devis gratuit ou posez-nous vos questions. Nous vous répondons sous 24h.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* FORM */}
            <div>
              <h2 className="font-display text-2xl font-bold mb-6">Demande de devis gratuit</h2>
              {submitted ? (
                <div className="bg-trust/10 border border-trust/20 rounded-xl p-8 text-center">
                  <p className="font-semibold text-lg mb-2">Merci pour votre message !</p>
                  <p className="text-sm text-muted-foreground">Nous vous répondrons dans les 24h.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Nom *</label>
                      <input required className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Votre nom" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Téléphone *</label>
                      <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="06 XX XX XX XX" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="votre@email.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Type de prestation</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>Vitre cassée / Urgence</option>
                      <option>Fenêtres alu / PVC</option>
                      <option>Vitrage isolant</option>
                      <option>Miroirs sur mesure</option>
                      <option>Verrière d'atelier</option>
                      <option>Agencement commerce</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Message *</label>
                    <textarea required rows={4} className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Décrivez votre projet ou votre besoin..." />
                  </div>
                  <Button type="submit" variant="hero" size="xl" className="w-full flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Envoyer ma demande
                  </Button>
                </form>
              )}
            </div>

            {/* INFO */}
            <div>
              <h2 className="font-display text-2xl font-bold mb-6">Nos coordonnées</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Adresse</p>
                    <p className="text-sm text-muted-foreground">168 rue de Charbonnière, 45800 Saint-Jean-de-Braye</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted">
                  <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Téléphone</p>
                    <p className="text-sm text-muted-foreground">
                      <a href="tel:0238610484" className="hover:underline">02.38.61.04.84</a>
                      {" · "}
                      <a href="tel:0685083028" className="hover:underline">06.85.08.30.28</a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted">
                  <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Email</p>
                    <p className="text-sm text-muted-foreground">
                      <a href="mailto:contact@miroiterie-busson.com" className="hover:underline">contact@miroiterie-busson.com</a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted">
                  <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Horaires</p>
                    <p className="text-sm text-muted-foreground">Lundi – Vendredi : 8h – 18h</p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-8 rounded-xl overflow-hidden border border-border">
                <iframe
                  title="Miroiterie BUSSON"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2708.5!2d1.9685!3d47.9136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s168+rue+de+Charbonni%C3%A8re+45800+Saint-Jean-de-Braye!5e0!3m2!1sfr!2sfr!4v1!5m2!1sfr!2sfr"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
