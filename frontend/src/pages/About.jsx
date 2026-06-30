import { motion } from "framer-motion";
import { Heart, Users, UtensilsCrossed } from "lucide-react";

export default function About() {
  return (
    <main data-testid="about-page">
      {/* Header */}
      <section
        data-testid="about-header"
        className="pt-40 pb-20 bg-[#EAE0D5] text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto px-6"
        >
          <p className="text-sm tracking-[0.3em] uppercase font-semibold text-[#8B5A2B] mb-4">
            Over ons
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-black tracking-tight text-[#2A2421]">
            Ons Verhaal
          </h1>
          <p className="mt-6 text-lg text-[#594A42] leading-relaxed">
            Hoe een klein hoekcafé uitgroeide tot de gezelligste huiskamer van
            de buurt.
          </p>
        </motion.div>
      </section>

      {/* Story & Ambiance */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7"
          >
            <img
              src="https://images.unsplash.com/photo-1691067987594-b1b7f84ba55a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGludGVyaW9yJTIwd2FybSUyMGxpZ2h0aW5nfGVufDB8fHx8MTc4Mjg1MTQ4NXww&ixlib=rb-4.1.0&q=85"
              alt="Houten tafels in het eetcafé"
              className="rounded-2xl w-full h-[460px] object-cover shadow-xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A2421] leading-tight">
              Begonnen met een idee en veel liefde
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#594A42]">
              In 2012 openden we de deuren van Lio met een simpel idee: een plek
              maken waar iedereen zich meteen thuis voelt. Geen poespas, wél
              eerlijk eten, een warm welkom en tafels waar je uren aan blijft
              zitten.
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#594A42]">
              Wat begon als een klein hoekcafé is uitgegroeid tot een vaste
              waarde in de buurt — maar de gezelligheid is precies hetzelfde
              gebleven.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section data-testid="values-section" className="bg-[#F4EDE4] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A2421] text-center mb-14">
            Waar wij voor staan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Gezelligheid voorop",
                text: "Een warme sfeer waar je vanzelf langer blijft hangen.",
              },
              {
                icon: UtensilsCrossed,
                title: "Eerlijk eten",
                text: "Verse, herkenbare gerechten met liefde bereid.",
              },
              {
                icon: Users,
                title: "Iedereen welkom",
                text: "Van een snelle borrel tot een gezellig avondje uit.",
              },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="text-center px-6"
              >
                <div className="w-14 h-14 rounded-full bg-[#8B5A2B] flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2A2421] mb-3">
                  {v.title}
                </h3>
                <p className="text-[#594A42] leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiance image strip */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            src="https://images.unsplash.com/photo-1580579026987-a06c0f0ea1ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxhbXN0ZXJkYW0lMjBjYWZlJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzgyODUxNDkzfDA&ixlib=rb-4.1.0&q=85"
            alt="Gasten genieten buiten bij het café"
            className="rounded-2xl w-full h-[380px] object-cover shadow-lg"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A2421] leading-tight">
              Kom langs en proef de sfeer
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#594A42]">
              Woorden zeggen maar zoveel. Het beste leer je Lio kennen door
              gewoon een keer binnen te lopen. De koffie staat klaar, de stoelen
              zijn warm en er is altijd een plekje vrij.
            </p>
            <p className="mt-4 font-display text-2xl text-[#8B5A2B] font-semibold">
              Tot snel bij Lio!
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
