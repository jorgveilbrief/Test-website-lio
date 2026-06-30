import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, MapPin, Phone, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

export default function Home() {
  return (
    <main data-testid="home-page">
      {/* Hero */}
      <section
        data-testid="hero-section"
        className="relative min-h-[92vh] flex items-center justify-center"
      >
        <img
          src="https://images.unsplash.com/photo-1764175761426-d45812365326?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHw0fHxjb3p5JTIwY2FmZSUyMGludGVyaW9yJTIwd2FybSUyMGxpZ2h0aW5nfGVufDB8fHx8MTc4Mjg1MTQ4NXww&ixlib=rb-4.1.0&q=85"
          alt="Sfeervol interieur van Eetcafé Lio"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-6 max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-sm tracking-[0.3em] uppercase font-semibold text-[#E8C9A0] mb-5"
          >
            Eetcafé · Amsterdam
          </motion.p>
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none text-white"
          >
            Welkom bij Eetcafé Lio
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-6 text-lg sm:text-xl text-[#F0E7DC] leading-relaxed"
          >
            Een warme plek voor goed eten en oprechte gezelligheid.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="mt-9">
            <Link
              to="/over-ons"
              data-testid="hero-cta-button"
              className="inline-flex items-center gap-2 bg-[#FDFBF7] text-[#2A2421] px-8 py-4 rounded-full font-semibold transition-all hover:bg-[#8B5A2B] hover:text-white hover:-translate-y-1 shadow-lg"
            >
              Ontdek ons verhaal
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Intro / Welcome */}
      <section
        data-testid="welcome-section"
        className="py-20 sm:py-32"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm tracking-[0.2em] uppercase font-semibold text-[#8B5A2B] mb-4">
              Jouw huiskamer in de stad
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A2421] leading-tight">
              Even thuiskomen, midden in de drukte
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#594A42]">
              Bij Lio draait alles om gezelligheid. Knus zitten aan een houten
              tafel, een goed glas in de hand en het geroezemoes van blije
              gasten om je heen. Of je nu komt voor een uitgebreide lunch, een
              borrel met vrienden of een rustig diner — je bent altijd welkom.
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#594A42]">
              Warme kleuren, eerlijk eten en een hartelijk onthaal. Dat is Lio.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1501843508755-af0829d48618?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBmb29kJTIwd29vZGVuJTIwdGFibGUlMjBydXN0aWN8ZW58MHx8fHwxNzgyODUxNDg1fDA&ixlib=rb-4.1.0&q=85"
              alt="Koffie op een rustieke houten tafel"
              className="rounded-2xl w-full h-[480px] object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#8B5A2B] text-white rounded-2xl px-8 py-6 shadow-lg hidden sm:block">
              <p className="font-display text-3xl font-bold">Sinds 2012</p>
              <p className="text-sm text-[#F0E7DC]">een begrip in de buurt</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Bento */}
      <section
        data-testid="info-section"
        className="bg-[#EAE0D5] py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A2421] text-center mb-14">
            Goed om te weten
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Openingstijden",
                testid: "info-card-hours",
                lines: ["Ma — Do: 11:00 – 23:00", "Vr — Za: 11:00 – 01:00", "Zondag: 12:00 – 22:00"],
              },
              {
                icon: MapPin,
                title: "Waar vind je ons",
                testid: "info-card-location",
                lines: ["Dorpsstraat 12", "1234 AB Amsterdam", "Vlakbij het centrum"],
              },
              {
                icon: Phone,
                title: "Reserveren",
                testid: "info-card-contact",
                lines: ["020 - 123 45 67", "hallo@eetcafelio.nl", "Of loop gewoon binnen"],
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                data-testid={card.testid}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-[#F4EDE4] rounded-xl p-8 border border-[#D5C5B5]/50 shadow-sm hover:-translate-y-2 transition-transform"
              >
                <div className="w-12 h-12 rounded-full bg-[#8B5A2B] flex items-center justify-center mb-5">
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2A2421] mb-4">
                  {card.title}
                </h3>
                <ul className="space-y-1.5 text-[#594A42]">
                  {card.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
