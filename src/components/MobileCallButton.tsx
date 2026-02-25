import { Phone } from "lucide-react";

const MobileCallButton = () => (
  <a
    href="tel:0238610484"
    className="md:hidden fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-urgent text-urgent-foreground px-5 py-3 rounded-full font-semibold shadow-lg animate-pulse-urgent transition-transform hover:scale-105"
  >
    <Phone className="h-5 w-5" />
    Appeler
  </a>
);

export default MobileCallButton;
