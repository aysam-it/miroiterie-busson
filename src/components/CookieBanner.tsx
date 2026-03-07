import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

const COOKIE_KEY = "busson_cookies_accepted";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(COOKIE_KEY);
    if (!accepted) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-0">
      <div className="md:mx-6 md:mb-6 bg-card border border-border rounded-xl shadow-glass p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 max-w-3xl md:ml-auto">
        <Cookie className="h-5 w-5 text-primary shrink-0 hidden sm:block" />
        <p className="text-sm text-muted-foreground flex-1">
          Ce site utilise des cookies fonctionnels uniquement. Aucun cookie publicitaire.{" "}
          <Link to="/mentions-legales" className="text-primary hover:underline">
            En savoir plus
          </Link>
        </p>
        <Button variant="default" size="sm" onClick={accept} className="shrink-0">
          J'accepte
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;
