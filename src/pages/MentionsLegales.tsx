const MentionsLegales = () => (
  <main className="pt-20">
    <section className="py-16 section-navy text-center">
      <div className="container mx-auto px-4">
        <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">Mentions Légales</h1>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-3xl prose prose-sm text-foreground">

        <h2 className="font-display text-2xl font-bold mb-4">Éditeur du site</h2>
        <p className="mb-2 text-muted-foreground">
          <strong className="text-foreground">Miroiterie BUSSON</strong><br />
          168 rue de Charbonnière, 45800 Saint-Jean-de-Braye<br />
          Téléphone : <a href="tel:0238610484" className="text-primary hover:underline">02.38.61.04.84</a><br />
          Email : <a href="mailto:contact@miroiterie-busson.com" className="text-primary hover:underline">contact@miroiterie-busson.com</a>
        </p>
        <p className="mb-6 text-muted-foreground">
          Forme juridique : Entreprise artisanale<br />
          Certification : QUALIBAT RGE
        </p>

        <h2 className="font-display text-2xl font-bold mb-4">Hébergement</h2>
        <p className="mb-6 text-muted-foreground">
          Ce site est hébergé par Lovable (lovable.dev).<br />
          Adresse : Lovable, disponible sur lovable.dev
        </p>

        <h2 className="font-display text-2xl font-bold mb-4">Propriété intellectuelle</h2>
        <p className="mb-6 text-muted-foreground">
          L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes) est la propriété exclusive de Miroiterie BUSSON, sauf mention contraire. Toute reproduction, distribution, modification ou utilisation de ces contenus sans autorisation préalable est strictement interdite.
        </p>

        <h2 className="font-display text-2xl font-bold mb-4">Responsabilité</h2>
        <p className="mb-6 text-muted-foreground">
          Miroiterie BUSSON s'efforce d'assurer l'exactitude des informations diffusées sur ce site. Toutefois, elle ne saurait être tenue responsable des omissions, inexactitudes ou erreurs contenues dans ces pages. L'utilisation des informations et contenus disponibles sur ce site se fait sous l'entière responsabilité de l'utilisateur.
        </p>

        <h2 className="font-display text-2xl font-bold mb-4">Protection des données personnelles (RGPD)</h2>
        <p className="mb-4 text-muted-foreground">
          Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données personnelles vous concernant.
        </p>
        <p className="mb-4 text-muted-foreground">
          Les données collectées via le formulaire de contact (nom, téléphone, email, message) sont utilisées uniquement pour répondre à vos demandes de devis et ne sont jamais transmises à des tiers.
        </p>
        <p className="mb-6 text-muted-foreground">
          Pour exercer vos droits, contactez-nous à : <a href="mailto:contact@miroiterie-busson.com" className="text-primary hover:underline">contact@miroiterie-busson.com</a>
        </p>

        <h2 className="font-display text-2xl font-bold mb-4">Cookies</h2>
        <p className="text-muted-foreground">
          Ce site utilise des cookies strictement nécessaires à son fonctionnement. Aucun cookie publicitaire ou de suivi n'est utilisé. En poursuivant votre navigation, vous acceptez l'utilisation de ces cookies fonctionnels.
        </p>
      </div>
    </section>
  </main>
);

export default MentionsLegales;
