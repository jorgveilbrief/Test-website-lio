import { Coffee, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="footer"
      className="bg-[#2A2421] text-[#EAE0D5] py-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Coffee className="w-6 h-6 text-[#C99A6B]" />
            <span className="font-display text-2xl font-bold">Eetcafé Lio</span>
          </div>
          <p className="text-[#C2B4A8] leading-relaxed text-sm max-w-xs">
            Een warme plek voor goed eten, een goed glas en oprechte
            gezelligheid. Tot snel!
          </p>
        </div>

        <div data-testid="footer-contact-info">
          <h4 className="font-display text-lg font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-[#C2B4A8]">
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#C99A6B]" />
              Dorpsstraat 12, 1234 AB Amsterdam
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#C99A6B]" />
              020 - 123 45 67
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#C99A6B]" />
              hallo@eetcafelio.nl
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Openingstijden</h4>
          <ul className="space-y-2 text-sm text-[#C2B4A8]">
            <li className="flex justify-between max-w-[220px]">
              <span>Ma — Do</span>
              <span>11:00 – 23:00</span>
            </li>
            <li className="flex justify-between max-w-[220px]">
              <span>Vr — Za</span>
              <span>11:00 – 01:00</span>
            </li>
            <li className="flex justify-between max-w-[220px]">
              <span>Zondag</span>
              <span>12:00 – 22:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-12 pt-6 border-t border-white/10 text-center text-xs text-[#8C7E72]">
        © {new Date().getFullYear()} Eetcafé Lio. Alle rechten voorbehouden.
      </div>
    </footer>
  );
}
