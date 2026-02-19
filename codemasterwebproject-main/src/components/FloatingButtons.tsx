import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

export const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 rounded-full gradient-bg p-3 text-primary-foreground shadow-lg transition-transform hover:scale-110"
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};

export const WhatsAppButton = () => (
  <a
    href="https://wa.me/919876543210?text=Hi%20CodeMaster!%20I%20want%20to%20know%20more%20about%20your%20courses."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-full bg-[hsl(142,70%,45%)] px-4 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-110"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="h-5 w-5" />
    <span className="hidden sm:inline">Chat with us</span>
  </a>
);
