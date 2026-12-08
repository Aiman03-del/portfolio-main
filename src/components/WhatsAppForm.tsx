import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function WhatsAppForm() {
  const [message, setMessage] = useState("");
  const waNumber = "8801538288739";

  const handleSend = () => {
    if (!message) return;
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="Hi Aiman, I'd like to discuss a project..."
        className="flex-1 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm text-white transition-colors outline-none placeholder:text-white/50 focus:border-orange"
      />
      <button
        onClick={handleSend}
        className="inline-flex items-center justify-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-medium whitespace-nowrap text-ink transition-transform hover:-translate-y-0.5"
      >
        Message on WhatsApp
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange text-white">
          <ArrowRight className="h-4 w-4" />
        </span>
      </button>
    </div>
  );
}
